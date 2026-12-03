pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat '"C:\\Program Files\\nodejs\\npm.cmd" install'
            }
        }

        stage('Run Tests') {
            steps {
                bat '"C:\\Program Files\\nodejs\\npm.cmd" test'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t set1-q4-node-app .'
            }
        }
    }
}