SPRINT 0 – DESIGN DOCUMENT
HungryHut –  From Hut to Heart

1. Problem Statement
The objective is to design a Food Ordering Application that allows users to browse restaurants and menus, add/remove items from cart, place and manage orders, and view confirmations. The system should be secure, scalable, and user-friendly.

2. Objective
To build a scalable, user-centric food ordering system with clean architecture.

3. MVP (Minimum Viable Product)
Core Features:
- Browse restaurants and menus
- Add/remove items from cart
- Update quantity
- Place order
- Order confirmation
- Basic order history
- Email notifications
- Advanced Validation
- API Integration
- AI Recommendation Feature


4. System Architecture
Frontend (React.js) → Backend (Spring Boot APIs) → Database (MySQL) 

5. Technology Stack
Frontend: React.js
Backend: Spring Boot, Java, REST APIs
Database: MySQL, JPA

6. User Roles
Customer:
- Browse, order, view history, get AI suggestions
Admin:
- Manage restaurants, menus, orders

7. Functional Modules
Authentication:
- Signup/Login, role-based access
Restaurant & Menu:
- View restaurants and categorized menus
Cart:
- Add/remove/update items, total price
Order:
- Place orders, confirmation, history

 
8. Database Design
Tables:
- Users, Restaurants, Categories, MenuItems, Orders
Relationships:
Restaurant → Categories → MenuItems
User → Orders

9. Key Design Decisions
- Layered architecture (Controller, Service, Repository)
- REST API communication
- Error handling & logging

10. UI Design Principles
- Clean, responsive UI
- Consistent styling
- Easy navigation
- AI interaction section

11. Security
- Role-based authorization
- Input validation
- Secure APIs



12. API Design
- GET /restaurants
- GET /menu/{id}
- POST /cart
- POST /order

13. End-to-End Flow
Customer:
Login → Browse → Add to Cart → Order → AI Recommendation
Admin:
Login → Manage → View Orders → Update Status

14. Conclusion
This design delivers a working MVP with scalable architecture to enhance user experience.

