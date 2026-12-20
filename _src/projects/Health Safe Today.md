[**Health Safe Today**](https://www.healthsafetoday.com/)

**Description:**

HealthSafe is a pioneering digital health platform that aims to revolutionize healthcare by providing individuals with access to their health records and empowering them to make informed choices. With the rapid adoption of smartphones in India, HealthSafe recognized the opportunity to create a mobile-first, digital health wallet.

As a backend developer for HealthSafe, my primary focus was on developing and maintaining the RESTful APIs and managing the database. I played a crucial role in ensuring the seamless integration of the platform with existing systems and worked towards creating an interoperable ecosystem for the entire healthcare industry.

**Outcome:**

The outcome of the HealthSafe project has been remarkable. The platform offers individuals the convenience of accessing their health records on their mobile devices, similar to accessing their bank accounts. This empowers users to have greater control over their health data and make informed decisions about their well-being.

HealthSafe's interoperable platform has brought together various stakeholders in the healthcare industry, including healthcare providers, laboratories, and pharmacies, onto a single integrated platform. This has resulted in improved coordination, streamlined processes, and enhanced healthcare outcomes for individuals.

By providing a dynamic and user-friendly interface, HealthSafe has facilitated the digitization of health records and has made healthcare more accessible and efficient. The project has paved the way for a future where individuals can take charge of their health and leverage technology to enhance their overall well-being.  

## API & Deployment (Backend)

> Note: exact endpoint names are being documented. The summary below reflects the stack and deploy setup I owned.

### Stack

| Layer | Technology |
|-------|------------|
| **API framework** | NestJS (Node.js) |
| **Database** | MongoDB |
| **Auth** | JWT access tokens with role-based guards |
| **Integration** | Interoperable ecosystem: providers, labs, pharmacies |
| **Storage** | AWS S3 for media and static assets |

### API Areas

- Health records: read and manage personal health data
- Provider, lab, and pharmacy integration endpoints
- Interoperable data exchange across stakeholders
- User authentication and role management

### Deployment

- **Compute:** AWS EC2 (and DigitalOcean droplets for some services)
- **Storage/CDN:** AWS S3 for media and static assets
- **Domain/DNS:** GoDaddy
- **Mobile:** mobile-first app distributed via app stores
- **Process manager:** PM2 on the server
- **Environment:** production config via environment variables (DB URI, JWT secrets, S3 keys)
- **Updates:** manual deploy over SSH; code pulled, built, and restarted

## Outcomes / Metrics

> Numbers to be confirmed. Replace placeholders with real values.

- Users / downloads: to be confirmed
- Requests per day (or month): to be confirmed
- API latency (p95): to be confirmed
- Uptime: to be confirmed
- Revenue / funds raised: to be confirmed
- Other (campaigns, sellers, merchants): to be confirmed
