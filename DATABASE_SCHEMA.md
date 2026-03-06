# Database Schema Reference

## Collections & Fields

### Users Collection

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed),
  profilePicture: String (default: placeholder),
  bio: String (max 500 chars),
  skillsToTeach: [
    {
      skillName: String,
      experienceLevel: String (enum: beginner, intermediate, advanced, expert),
      description: String
    }
  ],
  skillsToLearn: [
    {
      skillName: String,
      priority: String (enum: low, medium, high)
    }
  ],
  overallExperienceLevel: String (enum: beginner, intermediate, advanced),
  availability: {
    monday: { start: String (HH:MM), end: String (HH:MM) },
    tuesday: { start: String, end: String },
    wednesday: { start: String, end: String },
    thursday: { start: String, end: String },
    friday: { start: String, end: String },
    saturday: { start: String, end: String },
    sunday: { start: String, end: String }
  },
  rating: {
    average: Number (0-5, default: 0),
    count: Number (default: 0)
  },
  isAdmin: Boolean (default: false),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### SkillMatch Collection

```javascript
{
  _id: ObjectId,
  requester: ObjectId (ref: User),
  recipient: ObjectId (ref: User),
  skillBeingTaught: {
    skillName: String,
    experienceLevel: String
  },
  skillBeingLearned: String,
  compatibilityScore: Number (0-100),
  status: String (enum: pending, accepted, rejected, completed),
  message: String,
  sentAt: Date (default: now),
  respondedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Conversation Collection

```javascript
{
  _id: ObjectId,
  participants: [ObjectId] (ref: User),
  skillMatch: ObjectId (ref: SkillMatch),
  lastMessage: ObjectId (ref: Message),
  createdAt: Date,
  updatedAt: Date
}
```

### Message Collection

```javascript
{
  _id: ObjectId,
  conversation: ObjectId (ref: Conversation, required),
  sender: ObjectId (ref: User, required),
  content: String (required),
  isRead: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### Session Collection

```javascript
{
  _id: ObjectId,
  skillMatch: ObjectId (ref: SkillMatch, required),
  teacher: ObjectId (ref: User, required),
  learner: ObjectId (ref: User, required),
  skill: String,
  startTime: Date (required),
  endTime: Date (required),
  status: String (enum: scheduled, completed, cancelled),
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Review Collection

```javascript
{
  _id: ObjectId,
  session: ObjectId (ref: Session, required),
  reviewer: ObjectId (ref: User, required),
  reviewee: ObjectId (ref: User, required),
  teachingQuality: Number (1-5),
  communication: Number (1-5),
  reliability: Number (1-5),
  comment: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Indexes

### Recommended Indexes for Performance

```javascript
// Users
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ "skillsToTeach.skillName": 1 })
db.users.createIndex({ isActive: 1 })

// SkillMatch
db.skillmatches.createIndex({ requester: 1 })
db.skillmatches.createIndex({ recipient: 1 })
db.skillmatches.createIndex({ status: 1 })

// Conversations
db.conversations.createIndex({ participants: 1 })

// Messages
db.messages.createIndex({ conversation: 1 })
db.messages.createIndex({ sender: 1 })
db.messages.createIndex({ createdAt: 1 })

// Sessions
db.sessions.createIndex({ teacher: 1 })
db.sessions.createIndex({ learner: 1 })
db.sessions.createIndex({ startTime: 1 })

// Reviews
db.reviews.createIndex({ reviewee: 1 })
db.reviews.createIndex({ reviewer: 1 })
```

## Relationships

### User Relationships
- User can create multiple SkillMatches (requester or recipient)
- User can participate in multiple Conversations
- User can send/receive multiple Messages
- User can be teacher/learner in multiple Sessions
- User can give/receive multiple Reviews

### SkillMatch Relationships
- Belongs to 2 Users (requester & recipient)
- Can have 1 Conversation
- Can have multiple Sessions

### Conversation Relationships
- Has 2 Users (participants)
- References 1 SkillMatch (optional)
- Has many Messages
- Has 1 lastMessage (latest)

### Message Relationships
- Belongs to 1 Conversation
- Sent by 1 User

### Session Relationships
- References 1 SkillMatch
- Has 1 Teacher (User)
- Has 1 Learner (User)
- Can have multiple Reviews

### Review Relationships
- References 1 Session
- Given by 1 User (reviewer)
- Given to 1 User (reviewee)

## Sample Queries

### Find all skills a user wants to learn
```javascript
db.users.findOne({ _id: ObjectId("...") })
```

### Find users who teach a specific skill
```javascript
db.users.find({
  "skillsToTeach.skillName": { $regex: "Python", $options: "i" },
  isActive: true
})
```

### Find pending skill requests for a user
```javascript
db.skillmatches.find({
  recipient: ObjectId("..."),
  status: "pending"
})
```

### Find user conversation
```javascript
db.conversations.findOne({
  participants: { $all: [ObjectId("user1"), ObjectId("user2")] }
})
```

### Find user's messages in conversation
```javascript
db.messages.find({
  conversation: ObjectId("...")
}).sort({ createdAt: -1 })
```

### Find user's completed sessions
```javascript
db.sessions.find({
  $or: [
    { teacher: ObjectId("...") },
    { learner: ObjectId("...") }
  ],
  status: "completed"
})
```

### Calculate user average rating
```javascript
db.reviews.aggregate([
  { $match: { reviewee: ObjectId("...") } },
  {
    $group: {
      _id: null,
      avgTeachingQuality: { $avg: "$teachingQuality" },
      avgCommunication: { $avg: "$communication" },
      avgReliability: { $avg: "$reliability" },
      totalReviews: { $sum: 1 }
    }
  }
])
```

## Data Validation Rules

### Users
- Email must be valid format
- Password must be minimum 6 characters (hashed before storage)
- profilePicture should be valid URL
- bio max 500 characters
- Experience levels: beginner, intermediate, advanced, expert

### SkillMatch
- requester != recipient
- compatibility score: 0-100
- status values: pending, accepted, rejected, completed

### Messages
- content cannot be empty
- conversation must exist
- sender must be conversation participant

### Sessions
- startTime < endTime
- teacher != learner
- startTime should be in future (for validation)

### Reviews
- ratings must be 1-5
- reviewer != reviewee
- session must be completed before review

---

**Last Updated**: March 2024
