from flask import Flask, render_template, send_from_directory, redirect, url_for, request

app = Flask(__name__)

# Tu página de inicio
@app.route('/')
def home():
    return render_template('index.html')

@app.route('/lumante')
def lumante():
    return render_template('solucion-automatizacion.html')

@app.route('/desarrollo-web')
def desarrollo_web():
    return render_template('solucion-comercio.html')

@app.route('/solucion-automatizacion')
def redirect_auto():
    return redirect(url_for('lumante'), code=301)

@app.route('/solucion-comercio')
def redirect_comercio():
    return redirect(url_for('desarrollo_web'), code=301)

if __name__ == '__main__':
    app.run(debug=True)

@app.route('/login', methods=['GET', 'POST'])
def login():
    error = None
    if request.method == 'POST':
        # Simulamos el error cuando intentan ingresar
        error = 'Usuario o contraseña incorrectos. Por favor, verifica tus credenciales.'

    # ¡AQUÍ ESTABA EL ERROR! Debemos decirle a Flask que está en la carpeta registration
    return render_template('registration/login.html', error=error)

# Esto le dice a Google que tiene permiso para leer toda tu página
@app.route('/robots.txt')
def static_from_root():
    return send_from_directory(app.static_folder, request.path[1:])

# Opcional pero recomendado: Generar un sitemap estático y ponerlo en tu carpeta /static
@app.route('/sitemap.xml')
def sitemap():
    return send_from_directory(app.static_folder, 'sitemap.xml')