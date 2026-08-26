CREATE TABLE `user` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text(255) NOT NULL,
	`age` integer NOT NULL,
	`email` text(255) NOT NULL UNIQUE,
	`password` text(255) NOT NULL
);
