
pipeline {
    agent any

    options {
        timestamps()
        skipDefaultCheckout(true)
    }

    environment {
        APP_NAME = 'testing-lab'
        NODE_ENV = 'test'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Verify Environment') {
            steps {
                nodejs(nodeJSInstallationName: 'NodeJS-22') {
                    sh '''
                        node --version
                        npm --version
                    '''
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                nodejs(nodeJSInstallationName: 'NodeJS-22') {
                    sh 'npm ci'
                }
            }
        }

        stage('Test') {
            steps {
                nodejs(nodeJSInstallationName: 'NodeJS-22') {
                    sh 'npm test'
                }
            }
        }

        stage('Build') {
            steps {
                nodejs(nodeJSInstallationName: 'NodeJS-22') {
                    sh 'npm run build'
                }

                archiveArtifacts artifacts: 'dist/*.tgz',
                                 fingerprint: true
            }
        }

        stage('Credentials Test') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'demo-api-token',
                        variable: 'API_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        test -n "$API_TOKEN"
                        echo "Credential successfully loaded."
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully.'
        }

        failure {
            echo 'Pipeline failed. Check the failed stage.'
        }

        always {
            echo 'Pipeline execution finished.'
        }
    }
}

