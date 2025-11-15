pipeline {
  agent any
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Build') {
      steps {
        sh 'docker build -t playwright-fashionhub .'
      }
    }
    stage('Test') {
      steps {
        sh 'docker run --rm -e ENV=prod playwright-fashionhub'
      }
    }
    //This tells Jenkins to store the file pull_requests.csv as a build artifact.
    // allowEmptyArchive: true --> in case CSV not generated, build wont fail, and only archiving step is skipped.
    stage('Archive') {
      steps {
        archiveArtifacts artifacts: 'pull_requests.csv', allowEmptyArchive: true
      }
    }
  }

  //Jenkins parses XML files and then shows the results.
  post {
    always {
      junit '**/test-results/**/*.xml'
    }
  }
}
