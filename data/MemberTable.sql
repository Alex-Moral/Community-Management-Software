create table public.member (
  "UserID" bigint not null,
  "Div" varchar(100) null,
  "Rank" varchar(100) null,
  "WildWest" boolean null,
  "ArcaneOdyssey" boolean null,
  "Deepwoken" boolean null,
  "Timezone" varchar(5) null,
  "LastAttendanceDate" date null,
  "LastContactDate" date null,
  "LastContactPerson" bigint null,
  "Comments" varchar(200) null,
  constraint member_pkey primary key ("UserID")
) TABLESPACE pg_default;