pipeline {
  agent {
    kubernetes {
      label 'dind-agent'
    }
  }

  environment {
    AWS_REGION = 'ap-south-1'
    ACCOUNT_ID = '463356420488'
    ECR_REPO   = 'conductor-stats'
  }

  stages {

    stage('Build') {
      steps {
        sh 'docker build -t conductor-stats:latest .'
      }
    }

    stage('Login to ECR ') {
      steps {
        sh """
          aws ecr get-login-password --region ${AWS_REGION} | \
          docker login --username AWS --password-stdin \
          ${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com
        """
      }
    }

    stage('Push') {
      steps {
        sh """
          docker tag conductor-stats:latest \
          ${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPO}:latest
          docker push \
          ${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPO}:latest
        """
      }
    }
  }
}
