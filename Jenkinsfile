pipeline {
    agent any

    stages {
        stage('Préparation') {
            steps {
                echo '1️⃣ Clonage du dépôt et préparation de l’environnement...'
            }
        }

        stage('Build') {
            steps {
                echo '2️⃣ Construction du projet (ex: npm install ou composer install)...'
            }
        }

        stage('Test') {
            steps {
                echo '3️⃣ Exécution des tests automatisés...'
            }
        }

        stage('Déploiement') {
            steps {
                echo '4️⃣ Déploiement de l’application en production 🚀'
            }
        }
    }

    post {
        success {
            echo '✅ Pipeline exécuté avec succès !'
        }
        failure {
            echo '❌ Une erreur est survenue pendant le pipeline.'
        }
    }
}
