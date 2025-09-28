from flask import Flask, request, jsonify
from flask_cors import CORS
import re
import os

app = Flask(__name__)
CORS(app)

TEXT_FILE = os.path.join(os.path.dirname(__file__), 'data', 'ressource-chatbot.txt')

def load_content():
    with open(TEXT_FILE, 'r', encoding='utf-8') as f:
        return f.read()

def extract_section(content, section_name):
    # Pattern optimisé pour toutes les sections
    pattern = re.compile(
        rf"{section_name}[^\n]*:(.*?)(?=\n\/{3,}|\n[A-Z][^\n]*:|$)",
        re.DOTALL
    )
    match = pattern.search(content)
    if match:
        result = match.group(1).strip()
        # Nettoyage commun à toutes les sections
        result = re.sub(r'\n\s+', '\n', result)  # Normalise les espaces
        result = re.sub(r'(?<=\w)\n(?=\w)', ' ', result)  # Joint les mots coupés
        return result
    return None

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        content = load_content()
        user_question = request.json.get('question', '').lower()

        # Dictionnaire des sections avec leurs mots-clés
        sections = {
            "produits": {
                "keywords": r"produits?|cafés?|variétés?|atlas|toubkal|women|forest",
                "section_name": "Our Products",
                "response_header": "☕ NOS PRODUITS",
                "format": lambda x: re.sub(r'-\s*', '• ', x)
            },
            "contact": {
                "keywords": r"contact|email|téléphone|adresse|joindre|contacter|appeler",
                "section_name": "Informations de Contact",
                "response_header": "📞 CONTACT",
                "format": lambda x: x.replace('T\nelephone', 'Téléphone')
            },
            "mission": {
                "keywords": r"mission|valeurs|principes|engagement|vision",
                "section_name": "Notre Mission & Valeurs",
                "response_header": "🌟 NOTRE MISSION",
                "format": lambda x: x
            },
            "navigation": {
                "keywords": r"naviguer|menu|sections|parties|site|où trouver",
                "section_name": "Navigation",
                "response_header": "🗺 NAVIGATION",
                "format": lambda x: x
            }
        }

        for section, config in sections.items():
            if re.search(config["keywords"], user_question):
                content = extract_section(content, config["section_name"])
                if content:
                    formatted_content = config["format"](content)
                    return jsonify({
                        "answer": f"{config['response_header']} :\n\n{formatted_content}\n\n////////////////////////////////////////"
                    })
                return jsonify({"answer": f"Information non disponible pour la section {section}"})

        return jsonify({
            "answer": "Posez-moi une question sur :\n- Nos produits\n- Nous contacter\n- Notre mission\n- Navigation\n\n////////////////////////////////////////"
        })

    except Exception as e:
        print(f"ERREUR: {str(e)}")
        return jsonify({"answer": "Service temporairement indisponible"}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)