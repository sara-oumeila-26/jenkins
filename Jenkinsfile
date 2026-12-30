pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.66.1-noble'
            args '-u root --entrypoint='
        }
    }
    parameters {
        booleanParam(name: 'ISTAG', defaultValue: true, description: 'Voulez vous lancer avec  ou sans tag ?')
        choice(name: 'TAGS', choices: ['@invalid', '@smoke', '@TNR'], description: 'Choisi un tag')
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

          stage('Lancement de test') {
            steps {
                script{
                    if(params.ISTAG==true){
                        //npx playwright test --grep "@invalid"
                        echo "npx playwright test --grep '${params.TAGS}'"
                    }else {
                        echo 'npx playwright test'
                    }
                }
            }
        }
        // stage('lancer le test'){
        //     steps{
        //         sh "npx playwright test"
        //     }
        // }
    }
}
