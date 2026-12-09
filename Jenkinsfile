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

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests...'
                sh 'npm test'
            }
        }

        stage('Build') {
            steps {
                echo 'Building application package...'
                sh 'npm run build'

                echo 'Archiving build artifact...'
                archiveArtifacts artifacts: 'dist/*.tgz',
                                 fingerprint: true
            }
        }

        stage('Credentials Test') {
            steps {
                echo 'Checking Jenkins credential binding...'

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
            echo 'Pipeline failed. Check the failed stage and console output.'
        }

        always {
            echo 'Pipeline execution finished.'
        }
    }
}
