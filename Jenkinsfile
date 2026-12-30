pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.59.1-noble'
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