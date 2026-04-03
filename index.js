const express = require("express");

const app = express();
const PORT = process.env.PORT || 80;

const certificates = [
  {
    id: 1,
    name: "AWS Solutions Architect Associate",
    issuer: "Amazon Web Services",
    holder: "Jane Doe",
    issuedAt: "2025-03-15",
    expiresAt: "2028-03-15",
    status: "active",
  },
  {
    id: 2,
    name: "Certified Kubernetes Administrator",
    issuer: "CNCF",
    holder: "John Smith",
    issuedAt: "2024-11-01",
    expiresAt: "2027-11-01",
    status: "active",
  },
  {
    id: 3,
    name: "Professional Scrum Master I",
    issuer: "Scrum.org",
    holder: "Jane Doe",
    issuedAt: "2023-06-20",
    expiresAt: null,
    status: "active",
  },
  {
    id: 4,
    name: "Azure Fundamentals AZ-900",
    issuer: "Microsoft",
    holder: "Carlos Rivera",
    issuedAt: "2022-01-10",
    expiresAt: "2025-01-10",
    status: "expired",
  },
];

app.get("/", (req, res) => {
  res.json({ message: "Certificates API", version: "1.0.0" });
});

app.get("/certificates", (req, res) => {
  res.json(certificates);
});

app.get("/certificates/:id", (req, res) => {
  const cert = certificates.find((c) => c.id === parseInt(req.params.id));
  if (!cert) {
    return res.status(404).json({ error: "Certificate not found" });
  }
  res.json(cert);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});