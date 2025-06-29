CREATE TABLE member (
    UserID VARCHAR(18),
    Div VARCHAR(100),
    Rank VARCHAR(100),
    WildWest BOOLEAN DEFAULT FALSE,
    ArcaneOdyssey BOOLEAN DEFAULT FALSE,
    Deepwoken BOOLEAN DEFAULT FALSE,
    EventsAttended INTEGER(4),
    Region VARCHAR(4),
    LastAttendanceDate DATE,
    LastContantDate DATE,
    LastContantPerson INTEGER(18),
    Comments VARCHAR(200)
);