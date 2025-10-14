pipeline {
    agent any

    stages {
        stage('Préparation') {
            steps {
                echo '1️⃣ Clonage du dépôt et préparation de l’environnement...'
            }
        }

        stage('Build') {
---

## 🧱 Structure de base d’un `Jenkinsfile`

Voici la **structure standard** (Declarative Pipeline) :

```groovy
pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Compilation du projet...'
            }
        }

        stage('Test') {
            steps {
                echo 'Exécution des tests...'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Déploiement de l’application...'
            }
        }
    }
}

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
