# Sweet Delights Cake Shop - Spring Boot Backend

This is the Spring Boot backend for the Sweet Delights e-commerce cake shop.

## Features

- RESTful API for cake management
- User authentication and authorization with JWT
- Order management system
- Secure payment processing integration
- Admin dashboard APIs
- H2 in-memory database for development

## Technology Stack

- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- H2 Database
- JWT Authentication
- Maven

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login
- POST `/api/auth/reset-password` - Password reset

### Cakes
- GET `/api/cakes` - Get all cakes (with filters)
- GET `/api/cakes/{id}` - Get cake by ID
- GET `/api/cakes/featured` - Get featured cakes
- POST `/api/cakes` - Create new cake (Admin only)
- PUT `/api/cakes/{id}` - Update cake (Admin only)
- DELETE `/api/cakes/{id}` - Delete cake (Admin only)

### Orders
- GET `/api/orders` - Get all orders (Admin only)
- GET `/api/orders/{id}` - Get order by ID
- GET `/api/orders/user/{userId}` - Get orders by user
- POST `/api/orders` - Create new order
- PUT `/api/orders/{id}` - Update order status (Admin only)

### Users
- GET `/api/users/me` - Get current user
- PUT `/api/users/me` - Update current user
- GET `/api/users` - Get all users (Admin only)

### Payments
- POST `/api/payments/create-intent` - Create Stripe payment intent

## Running the Application

```bash
cd backend
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## Database

The application uses H2 in-memory database. The console is available at:
`http://localhost:8080/h2-console`

Default credentials:
- JDBC URL: `jdbc:h2:mem:cakeshop`
- Username: `sa`
- Password: (empty)

## Security

The API uses JWT-based authentication. Protected endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Note

This backend is provided as a reference implementation. For the Vercel deployment, the frontend uses mock data and API calls. In production, you would:

1. Deploy this Spring Boot backend to a cloud service (AWS, Heroku, etc.)
2. Update the `NEXT_PUBLIC_API_URL` environment variable in the frontend
3. Configure a production database (PostgreSQL, MySQL, etc.)
4. Set up proper CORS configuration
5. Implement actual payment processing with Stripe
