CREATE TABLE member (
    UserID VARCHAR(18),
    Div VARCHAR(100) DEFAULT 'None',
    Rank VARCHAR(100) DEFAULT 'None',
    WildWest BOOLEAN DEFAULT FALSE,
    ArcaneOdyssey BOOLEAN DEFAULT FALSE,
    Deepwoken BOOLEAN DEFAULT FALSE,
    Region VARCHAR(4),
    EventsAttended INTEGER(4),
    LastAttendanceDate DATE,
    LastContactDate DATE,
    LastContantPerson VARCHAR(18) DEFAULT 'No one',
    Comments VARCHAR(200)
);