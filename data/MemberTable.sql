-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.member (
  UserID text NOT NULL,
  Div character varying DEFAULT 'None'::character varying,
  Rank character varying,
  WildWest boolean,
  ArcaneOdyssey boolean,
  Deepwoken boolean,
  Region character varying,
  LastAttendanceDate date,
  LastContactDate date,
  LastContactPerson text,
  Comments text,
  EventsAttended smallint DEFAULT '0'::smallint,
  GameNight boolean,
  Activity text,
  CONSTRAINT member_pkey PRIMARY KEY (UserID)
);