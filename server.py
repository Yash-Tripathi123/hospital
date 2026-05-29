import json
import mimetypes
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse


ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "hospital.db"
PORT = 4173


SEED = {
    "patients": [
        ("P-1001", "Anaya Rao", 34, "Female", "ICU", "Critical", "Dr. Meera Kapoor", 184500, "Admitted"),
        ("P-1002", "Kabir Shah", 52, "Male", "Cardiology", "High", "Dr. Arjun Menon", 76500, "Admitted"),
        ("P-1003", "Riya Malhotra", 27, "Female", "OPD", "Low", "Dr. Sana Qureshi", 2400, "Observation"),
        ("P-1004", "Om Prakash", 68, "Male", "Neurology", "Medium", "Dr. Veer Sethi", 112000, "Surgery Prep"),
        ("P-1005", "Tara Iyer", 8, "Female", "Pediatrics", "Medium", "Dr. Nisha Bedi", 18600, "Admitted"),
    ],
    "doctors": [
        ("D-201", "Dr. Meera Kapoor", "Critical Care", 14, "Morning", 4.9, "Available"),
        ("D-202", "Dr. Arjun Menon", "Cardiology", 18, "Evening", 4.8, "In Surgery"),
        ("D-203", "Dr. Sana Qureshi", "General Medicine", 23, "Morning", 4.7, "Available"),
        ("D-204", "Dr. Veer Sethi", "Neurology", 11, "Night", 4.9, "Rounds"),
    ],
    "appointments": [
        ("A-401", "Riya Malhotra", "Dr. Sana Qureshi", "09:30", "OPD", "Checked In"),
        ("A-402", "Kabir Shah", "Dr. Arjun Menon", "10:15", "Echo Review", "Waiting"),
        ("A-403", "Tara Iyer", "Dr. Nisha Bedi", "11:00", "Pediatric Follow-up", "Scheduled"),
        ("A-404", "Anaya Rao", "Dr. Meera Kapoor", "12:30", "ICU Family Brief", "Priority"),
    ],
    "labs": [
        ("L-901", "Anaya Rao", "ABG + Electrolytes", "High", "Processing", "18 min"),
        ("L-902", "Om Prakash", "MRI Brain", "High", "Queued", "45 min"),
        ("L-903", "Riya Malhotra", "CBC", "Low", "Completed", "10 min"),
    ],
    "pharmacy": [
        ("M-501", "Meropenem 1g", 42, 30, "Antibiotic", "Healthy"),
        ("M-502", "Insulin Glargine", 18, 25, "Diabetes", "Reorder"),
        ("M-503", "Noradrenaline", 9, 12, "Critical Care", "Urgent"),
        ("M-504", "Paracetamol IV", 130, 50, "Analgesic", "Healthy"),
    ],
    "wards": [
        ("ICU", 24, 20, "1:2", "High Load"),
        ("Emergency", 18, 14, "1:4", "Active"),
        ("General", 110, 78, "1:8", "Stable"),
        ("Pediatrics", 36, 21, "1:5", "Stable"),
    ],
}


def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with connect() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS patients (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                age INTEGER NOT NULL,
                gender TEXT NOT NULL,
                ward TEXT NOT NULL,
                condition TEXT NOT NULL,
                doctor TEXT NOT NULL,
                bill INTEGER NOT NULL DEFAULT 0,
                status TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS doctors (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                specialty TEXT NOT NULL,
                patients INTEGER NOT NULL DEFAULT 0,
                shift TEXT NOT NULL,
                rating REAL NOT NULL DEFAULT 4.6,
                status TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS appointments (
                id TEXT PRIMARY KEY,
                patient TEXT NOT NULL,
                doctor TEXT NOT NULL,
                time TEXT NOT NULL,
                type TEXT NOT NULL,
                status TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS labs (
                id TEXT PRIMARY KEY,
                patient TEXT NOT NULL,
                test TEXT NOT NULL,
                priority TEXT NOT NULL,
                status TEXT NOT NULL,
                tat TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS pharmacy (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                stock INTEGER NOT NULL,
                reorder_level INTEGER NOT NULL,
                category TEXT NOT NULL,
                status TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS wards (
                name TEXT PRIMARY KEY,
                beds INTEGER NOT NULL,
                occupied INTEGER NOT NULL,
                nurse_ratio TEXT NOT NULL,
                status TEXT NOT NULL
            );
            """
        )
        for table, rows in SEED.items():
            count = conn.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
            if count:
                continue
            placeholders = ",".join("?" for _ in rows[0])
            conn.executemany(f"INSERT INTO {table} VALUES ({placeholders})", rows)


def next_id(conn, table, prefix, base):
    count = conn.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
    return f"{prefix}-{base + count + 1}"


def rows(conn, table, order_by):
    return [dict(row) for row in conn.execute(f"SELECT * FROM {table} ORDER BY {order_by}")]


def bootstrap_payload():
    with connect() as conn:
        pharmacy = rows(conn, "pharmacy", "id")
        wards = rows(conn, "wards", "name")
        return {
            "patients": rows(conn, "patients", "id DESC"),
            "doctors": rows(conn, "doctors", "id DESC"),
            "appointments": rows(conn, "appointments", "id DESC"),
            "labs": rows(conn, "labs", "id DESC"),
            "pharmacy": [
                {
                    "id": item["id"],
                    "name": item["name"],
                    "stock": item["stock"],
                    "reorder": item["reorder_level"],
                    "category": item["category"],
                    "status": item["status"],
                }
                for item in pharmacy
            ],
            "wards": [
                {
                    "name": item["name"],
                    "beds": item["beds"],
                    "occupied": item["occupied"],
                    "nurseRatio": item["nurse_ratio"],
                    "status": item["status"],
                }
                for item in wards
            ],
        }


def create_patient(data):
    required = ["name", "age", "gender", "ward", "condition", "doctor"]
    validate(data, required)
    with connect() as conn:
        record = {
            "id": next_id(conn, "patients", "P", 1000),
            "name": data["name"].strip(),
            "age": int(data["age"]),
            "gender": data["gender"],
            "ward": data["ward"],
            "condition": data["condition"],
            "doctor": data["doctor"],
            "bill": 0,
            "status": "Admitted",
        }
        conn.execute(
            """
            INSERT INTO patients (id, name, age, gender, ward, condition, doctor, bill, status)
            VALUES (:id, :name, :age, :gender, :ward, :condition, :doctor, :bill, :status)
            """,
            record,
        )
        return record


def create_doctor(data):
    required = ["name", "specialty", "shift", "status"]
    validate(data, required)
    with connect() as conn:
        record = {
            "id": next_id(conn, "doctors", "D", 200),
            "name": data["name"].strip(),
            "specialty": data["specialty"].strip(),
            "patients": 0,
            "shift": data["shift"],
            "rating": 4.6,
            "status": data["status"],
        }
        conn.execute(
            """
            INSERT INTO doctors (id, name, specialty, patients, shift, rating, status)
            VALUES (:id, :name, :specialty, :patients, :shift, :rating, :status)
            """,
            record,
        )
        return record


def create_appointment(data):
    required = ["patient", "doctor", "time", "type", "status"]
    validate(data, required)
    with connect() as conn:
        record = {
            "id": next_id(conn, "appointments", "A", 400),
            "patient": data["patient"],
            "doctor": data["doctor"],
            "time": data["time"],
            "type": data["type"].strip(),
            "status": data["status"],
        }
        conn.execute(
            """
            INSERT INTO appointments (id, patient, doctor, time, type, status)
            VALUES (:id, :patient, :doctor, :time, :type, :status)
            """,
            record,
        )
        return record


def validate(data, fields):
    missing = [field for field in fields if not str(data.get(field, "")).strip()]
    if missing:
        raise ValueError(f"Missing required fields: {', '.join(missing)}")


class HospitalHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/bootstrap":
            self.send_json(bootstrap_payload())
            return
        self.serve_static(parsed.path)

    def do_POST(self):
        routes = {
            "/api/patients": create_patient,
            "/api/doctors": create_doctor,
            "/api/appointments": create_appointment,
        }
        parsed = urlparse(self.path)
        if parsed.path not in routes:
            self.send_json({"error": "Route not found"}, status=404)
            return
        try:
            data = self.read_json()
            self.send_json(routes[parsed.path](data), status=201)
        except ValueError as exc:
            self.send_json({"error": str(exc)}, status=400)
        except Exception:
            self.send_json({"error": "Unable to save record"}, status=500)

    def read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if not length:
            return {}
        return json.loads(self.rfile.read(length).decode("utf-8"))

    def send_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def serve_static(self, path):
        relative = "index.html" if path in ("", "/") else path.lstrip("/")
        target = (ROOT / relative).resolve()
        if ROOT not in target.parents and target != ROOT:
            self.send_error(403)
            return
        if not target.exists() or not target.is_file():
            self.send_error(404)
            return
        content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        body = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        print("%s - %s" % (self.address_string(), format % args))


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), HospitalHandler)
    print(f"Aarogya HMS running at http://localhost:{PORT}")
    print(f"SQLite database: {DB_PATH}")
    server.serve_forever()
