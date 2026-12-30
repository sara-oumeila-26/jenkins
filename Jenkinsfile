pipeline {
    agent {
        docker {
            image 'playwright/chrome:playwright-1.56.1'
            args '-u root --entrypoint='
        }
    }

    stages {
        
         stage('Installation des dépendances'){
            steps{
                sh "npm install"
            }
        }
        stage('verifier dependeance'){
            steps{
                sh "npx playwright --version"
            }
        }
        stage('lancer le test'){
            steps{
                echo "npx playwright test"
            }
        }
    }
}