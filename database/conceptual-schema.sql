-- MCN-000 design sketch. The demo keeps its receipts in memory.
PRAGMA foreign_keys = ON;
CREATE TABLE projects(id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE models(id INTEGER PRIMARY KEY, name TEXT NOT NULL, sha256 TEXT);
CREATE TABLE workflows(id INTEGER PRIMARY KEY, project_id REFERENCES projects, graph_json TEXT NOT NULL);
CREATE TABLE commands(id INTEGER PRIMARY KEY, contract_json TEXT NOT NULL);
CREATE TABLE agent_sessions(id INTEGER PRIMARY KEY, project_id REFERENCES projects, adapter TEXT NOT NULL);
CREATE TABLE permissions(id INTEGER PRIMARY KEY, operation TEXT NOT NULL, decision TEXT NOT NULL, scope_digest TEXT NOT NULL);
CREATE TABLE invocations(id INTEGER PRIMARY KEY, session_id REFERENCES agent_sessions, command_id REFERENCES commands, permission_id REFERENCES permissions);
CREATE TABLE command_executions(id INTEGER PRIMARY KEY, invocation_id REFERENCES invocations, exit_code INTEGER);
CREATE TABLE file_operations(id INTEGER PRIMARY KEY, execution_id REFERENCES command_executions, source TEXT, destination TEXT, expected_digest TEXT, reverses_id REFERENCES file_operations);
CREATE TABLE artifacts(id INTEGER PRIMARY KEY, workflow_id REFERENCES workflows, model_id REFERENCES models, content_digest TEXT);
CREATE TABLE diagnostics(id INTEGER PRIMARY KEY, execution_id REFERENCES command_executions, finding TEXT);
CREATE TABLE repair_procedures(id INTEGER PRIMARY KEY, diagnostic_id REFERENCES diagnostics, proposal TEXT);
CREATE TABLE receipts(id INTEGER PRIMARY KEY, artifact_id REFERENCES artifacts, execution_id REFERENCES command_executions, evidence_json TEXT NOT NULL);
CREATE TABLE knowledge(id INTEGER PRIMARY KEY, project_id REFERENCES projects, receipt_id REFERENCES receipts, note TEXT NOT NULL);
