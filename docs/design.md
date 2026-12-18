# Umoja Community – System Design

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover groups that match my interests.
2. As a visitor, I want to search communities by name so that I can find a specific group quickly.
3. As a member, I want to view a community's details so that I can understand its purpose.
4. As a member, I want to join a community so that I can participate in its activities.
5. As a member, I want to create posts so that I can share updates and information with the community.
6. As a member, I want to view upcoming community events so that I can plan to participate.
7. As an administrator, I want to create and manage communities so that the platform remains organized.
8. As an administrator, I want to manage users and memberships so that community participation remains safe and relevant.

## 2. Roles

### Admin
- Create, update, and remove communities.
- Manage users and membership requests.
- Moderate posts and manage community events.

### Member
- Browse and search communities.
- View community details and join communities.
- Create posts and view community events.

## 3. Entities

### User
- `id`: unique user identifier
- `name`: user's full name
- `email`: unique email address
- `passwordHash`: securely hashed password
- `role`: Admin or Member
- `createdAt`: account creation date

### Community
- `id`: unique community identifier
- `name`: community name
- `description`: purpose and details
- `type`: community category or type
- `createdAt`: creation date

### Membership
- `id`: unique membership identifier
- `userId`: identifier of the member
- `communityId`: identifier of the community
- `status`: pending, approved, or rejected
- `joinedAt`: membership date

### Post
- `id`: unique post identifier
- `userId`: author identifier
- `communityId`: community identifier
- `content`: post text
- `createdAt`: publication date

### Event
- `id`: unique event identifier
- `communityId`: community identifier
- `title`: event title
- `description`: event details
- `eventDate`: scheduled date and time
- `createdAt`: record creation date

## 4. API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/communities` | List all communities; optional `?search=name` filters by name | Public |
| GET | `/api/communities/:id` | Retrieve one community by ID; returns 404 if absent | Public |
| POST | `/api/communities` | Create a community | Admin (planned) |
| GET | `/api/communities/:id/members` | List community members | Member (planned) |
| POST | `/api/communities/:id/join` | Request membership | Member (planned) |
| POST | `/api/communities/:id/posts` | Publish a community post | Member (planned) |
| GET | `/api/communities/:id/events` | List community events | Public |

## 5. Initial Implementation Notes

The first version stores communities in an in-memory array inside `CommunitiesService`. Data is lost when the server restarts. In the next development phase, the service's storage implementation can be replaced with MongoDB while keeping the controller routes and request/response behavior stable.
