CREATE TABLE public."urls" (
  id text NOT NULL,
  user_id uuid NOT NULL,
  url text NOT NULL,
  created_at TIMESTAMP default now()
);

ALTER TABLE public."urls"
ADD constraint "pk_urls" primary key("id");

ALTER TABLE public."urls"
ADD constraint "fk_urls_user" foreign key("user_id") references auth.users("id");
