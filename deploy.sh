AWS_ACCOUNT_ID=${AWS_ACCOUNT_ID:?"AWS_ACCOUNT_ID is not set"}

# Log in to AWS ECR
aws ecr get-login-password --region eu-west-2 | docker login --username AWS --password-stdin "$AWS_ACCOUNT_ID.dkr.ecr.eu-west-2.amazonaws.com"

# Build Docker image
docker build --platform linux/amd64 -t sownd/ecr-test .

# Tag Docker image
docker tag sownd/ecr-test:latest "$AWS_ACCOUNT_ID.dkr.ecr.eu-west-2.amazonaws.com/sownd/ecr-test:latest"

# Push Docker image to AWS ECR
docker push "$AWS_ACCOUNT_ID.dkr.ecr.eu-west-2.amazonaws.com/sownd/ecr-test:latest"