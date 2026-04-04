# Docker Server Hosted on AWS Elastic Container Registry

A small Express server in a Docker image, deployed to AWS Elastic Container Registry (ECR).

---

## Prerequisites

- [Docker](https://www.docker.com/)
- [AWS CLI](https://aws.amazon.com/cli/) - configured with `aws configure`
- An existing ECR repository in your AWS account

---

## Local Development

```bash
npm install
npm start
```

Server runs on `http://localhost:80` by default.

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check - returns `{ message, version }` |
| GET | `/certificates` | Returns all certificates |
| GET | `/certificates/:id` | Returns a single certificate by ID |

---

## Deploy to AWS ECR

> **Note:** Set the required environment variables before running (your AWS account ID must never be committed to source control).

AWS requires **PORT 80**:
- `Dockerfile` - `EXPOSE 80`
- `index.js` - `const PORT = process.env.PORT || 80;`

Once all files are complete, to deploy:
- Hardcode it into ```deploy.sh```
  - run the command ```sh deploy.sh```

or  

- run the command (your your-account-id in placeholder)
  -  ```AWS_ACCOUNT_ID=<your-account-id> sh deploy.sh```

This will:
1. Authenticate Docker with AWS ECR
2. Build the Docker image for `linux/amd64`
3. Tag the image
4. Push the image to your ECR repository   


---


### ```LordMarshy 2026```
