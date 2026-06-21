## Database Migration Naming Convention

To maintain a clear and readable database history, all Prisma migrations must use the following naming convention:

### Naming format

```
<action>_<entity>
```

### Rules

* Use lowercase letters.
* Use snake_case.
* Use a clear verb describing the database operation.
* Use singular or plural entities consistently according to the database naming convention.
* The migration name must describe the schema change, not the reason behind it.
* Avoid generic names such as `update`, `fix`, `changes`, `new_tables`, or `test`.

### Common actions

* `create`: Create new tables or entities.
* `add`: Add new columns, indexes, or constraints.
* `remove`: Remove columns, indexes, or constraints.
* `rename`: Rename tables or columns.
* `change`: Modify existing structures or properties.

### Examples

Creating new tables:

```
create_users
create_roles
create_bookings
```

Adding fields or database objects:

```
add_avatar_to_users
add_status_to_orders
add_email_index_to_users
```

Removing elements:

```
remove_phone_from_users
remove_status_from_orders
```

Renaming or modifying structures:

```
rename_customer_to_client
change_email_nullable_in_users
```

### Creating a migration

Always create migrations with a descriptive name:

```bash
pnpm prisma migrate dev --name create_users
```

Prisma will automatically prepend the timestamp to the migration directory:

```
20260615183025_create_users
```
