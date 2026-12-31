pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.66.1-noble'
            args '-u root --entrypoint='
        }
    }

    parameters {
        booleanParam(name: 'ISTAG', defaultValue: true, description: 'Voulez-vous lancer avec un tag ?')
        choice(name: 'TAGS', choices: ['@invalid', '@smoke', '@TNR'], description: 'Choisir le tag')
        booleanParam(name: 'ISBROWSER', defaultValue: true, description: 'Voulez-vous choisir un navigateur ?')
        choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit','Mobile Chrome'], description: 'Choisir le navigateur')
    }

    // triggers {
    //     // tests de nuit, du lundi au vendredi
    //     cron('* * * * *')
    //     // vérifie GitHub toutes les 5 min
    //     // et lance le job s'il y a du nouveau
    //     //pollSCM('H/5 * * * *')
    // }

    stages {
        stage('Installation des dépendances') {
            steps {
                sh "npm install"
            }
        }

        stage('Vérifier les dépendances') {
            steps {
                sh "npx playwright --version"
            }
        }

        stage('Lancement de test') {
            steps {
                script {
                    if (params.ISTAG==true && params.ISBROWSER==true) {
                        sh "npx playwright test --grep '${params.TAGS}' --project='${params.BROWSER}'"
                    } else if (params.ISTAG==true) {
                        sh "npx playwright test --grep '${params.TAGS}'"
                    } else if (params.ISBROWSER==true) {
                        sh "npx playwright test --project='${params.BROWSER}'"
                    } else {
                        sh 'npx playwright test'
                    }
                }
            }
        }
    }
}

