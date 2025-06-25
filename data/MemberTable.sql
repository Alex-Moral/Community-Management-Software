CREATE TABLE Member (
    UserID INTEGER(18),
    Div VARCHAR(100),
    Rank VARCHAR(100),
    WildWest BOOLEAN,
    ArcaneOdyssey BOOLEAN,
    Deepwoken BOOLEAN,
    EventsAttended INTEGER(4),
    Timezone VARCHAR(5),
    LastAttendanceDate DATE,
    LastContantDate DATE,
    LastContantPerson INTEGER(18),
    Comments VARCHAR(200)
);

/*Do we need this table, since it is already function in Postgres?*/