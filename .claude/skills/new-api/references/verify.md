# Document and check

1. Update `README.md`: resources, relationships, query parameters, request bodies and delete behaviour, as applicable.
2. Confirm the app loads: `node -e "require('./src/app'); process.exit(0)"`
3. Add unit tests in `tests/` for the new validators and service rules, following the existing files, then run `npm test`.
4. If the database is reachable, start the server and exercise the endpoint with `curl`: success, invalid input (400) and missing record (404), plus duplicate (409) if there is a unique field. These calls write to the user's database, so use obvious test data and delete only the records you created. Stop the server afterwards.
5. Report the endpoints added, the defaults you chose, and what was and was not tested.
