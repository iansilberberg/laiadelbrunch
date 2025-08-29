#from flask import Flask, render_template, request, jsonify
import os
from mas import AgentSystemManager

#app = Flask(__name__)

# Si lo necesitás, cambia al directorio base de la app
# (Asegurate de que "config.json" y "fns.py" estén en este directorio o ajustar las rutas)

# Inicializar el AgentSystemManager con el archivo de configuración

print(os.getcwd())

manager = AgentSystemManager(config_json="config.json")

#print(manager.run(input="hola", verbose = True))

""" @app.route('/')
def index():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_message = data.get('message', '')
    user_id = data.get('user_id', None)
    
    # Ejecutar el flujo del sistema multiagente con el mensaje recibido.
    # Se pasa el user_id para mantener historiales separados.
    output = manager.run(input=user_message, user_id=user_id, verbose=True)
    
    # Se asume que la respuesta del agente final (responder) viene en el campo "response"
    response_text = output.get("response", "Lo siento, no tengo una respuesta.")
    return jsonify({'reply': response_text})

if __name__ == '__main__':
    app.run(debug=True)
 """