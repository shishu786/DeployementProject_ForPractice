pipeline {
    agent any

    environment {
        RECIPIENTS = "shishudabrase7890@gmail.com"   // <-- Change to your email
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node modules and Playwright browsers...'
                bat """
                    npm install
                    npx playwright install
                """
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running Playwright Cucumber tests with retry...'

                retry(2) {              // <-- Retries tests 2 times if failure occurs
                    bat """
                        set ENV=prod
                        set HEADLESS=false
                        set TRACE=true
                        npx cucumber-js --tags "@login or @register"
                    """
                }
            }
        }

        stage('Archive Reports') {
            steps {
                echo 'Archiving test results...'
                archiveArtifacts artifacts: 'test-results/**', fingerprint: true
                archiveArtifacts artifacts: 'playwright-report/**', fingerprint: true
                archiveArtifacts artifacts: '**/trace.zip', fingerprint: true
                archiveArtifacts artifacts: '**/screenshots/*.*', fingerprint: true
            }
        }
    }

    post {

        always {
            echo 'Build completed.'
        }

        success {
            emailext(
                subject: "Jenkins Job SUCCESS: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: """
Hello Team,

The Jenkins job **${env.JOB_NAME}** completed SUCCESSFULLY.

✔ Build Number: ${env.BUILD_NUMBER}
✔ Branch: ${env.GIT_BRANCH}

Regards,
Jenkins CI
                """,
                to: "${env.RECIPIENTS}"
            )
        }

        failure {
            emailext(
                subject: "Jenkins Job FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: """
Hello Team,

The Jenkins job **${env.JOB_NAME}** has FAILED.

❌ Build Number: ${env.BUILD_NUMBER}
❌ Branch: ${env.GIT_BRANCH}

Please check the console logs and reports attached in Jenkins.

Regards,
Jenkins CI
                """,
                to: "${env.RECIPIENTS}"
            )
        }
    }
}
