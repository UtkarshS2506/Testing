PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_audit_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`user_id` integer NOT NULL,
	`ip_address` text,
	`action` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_audit_logs`(`id`, `user_id`, `ip_address`, `action`) SELECT `id`, `user_id`, `ip_address`, `action` FROM `audit_logs`;--> statement-breakpoint
DROP TABLE `audit_logs`;--> statement-breakpoint
ALTER TABLE `__new_audit_logs` RENAME TO `audit_logs`;--> statement-breakpoint
PRAGMA foreign_keys=ON;