pipeline {
    agent any

    tools {
        nodejs "node18"
    }

    environment {
        NODE_ENV = 'production'
    }

    stages {
        stage('Préparation') {
            steps {
                echo '1️⃣ Clonage du dépôt et installation de Node.js...'
                sh 'node -v'
                sh 'npm -v'
            }
        }

        stage('Installation') {
            steps {
                echo '2️⃣ Installation des dépendances...'
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                echo '3️⃣ Construction du projet...'
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                echo '4️⃣ Lancement des tests...'
                sh 'npm test'
            }
        }

        stage('Déploiement') {
            when {
                branch 'main'
            }
            steps {
                echo '5️⃣ Déploiement de l’application 🚀'

            }
        }
    }

    post {
        success {
            echo '✅ Pipeline Node.js exécuté avec succès !'
        }
        failure {
            echo '❌ Erreur lors du pipeline Node.js.'
        }
    }
}
