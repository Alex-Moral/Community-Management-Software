CREATE TABLE History (
    WeekStart DATE,
    WeekEnd DATE,
    WeekNum INTEGER(6),
    Recuits INTEGER(3),
    Rally INTEGER(3)
);

CREATE TABLE Events (
    WeekNum INTEGER(6),
    HostID INTEGER(18),
    Attendance INTEGER(4),
    Game VARCHAR(6)
);

/*Do we need this in the VS code?  Keep these tables just for reference, until made in SQL?*/