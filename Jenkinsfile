pipeline {
	agent any
	options  {
		timestamps()
		skipDefaultCheckout(true)
		}
	environment {
		APP_NAME = 'testing-lab'
	}

	stages {
		stage('Checkout') {
			steps {
				echo 'Checking the source code'
				checkout scm
			}
		}
		stage('Test') {
			steps {
				echo 'Installing dependencies.'
				sh 'npm ci'

				echo 'Running unit tests.'
				sh 'npm test'
			}
		}
		stage('Build') {
			steps {
				echo 'Building application package.'
				sh '''
					mkdir -p dist
					npm pack --pack-destination dist
				''' 
			}
		}
		stage('Archive') {
			steps {
				archiveArtifacts(
					artifacts: 'dist/*.tgz',
					fingerprint: true
				)
			}
		}
	}

	post {
		always {
			echo 'Pipeline execution completed.'
		}
		success {
			echo 'Pipeline successful.'
		}
		failure {
			echo 'Pipeline failed. Check console output.'
		}
	}
}
