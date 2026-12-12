import sqlite3

DB_PATH = "data/students.db"

# Sample data arrays matching current JS data
students = [
    {"id":1,"name":"Ayesha Khan","Math":88,"Data Science":91,"CS":85,"Statistics":82,"English":90,"attendance":96},
    {"id":2,"name":"Ahmed Raza","Math":72,"Data Science":78,"CS":80,"Statistics":70,"English":74,"attendance":88},
    {"id":3,"name":"Fatima Noor","Math":94,"Data Science":89,"CS":92,"Statistics":90,"English":95,"attendance":98},
    {"id":4,"name":"Ali Hassan","Math":65,"Data Science":70,"CS":68,"Statistics":62,"English":71,"attendance":81},
    {"id":5,"name":"Zara Malik","Math":81,"Data Science":84,"CS":79,"Statistics":83,"English":87,"attendance":92},
    {"id":6,"name":"Usman Tariq","Math":76,"Data Science":73,"CS":88,"Statistics":75,"English":69,"attendance":85},
    {"id":7,"name":"Maryam Shah","Math":90,"Data Science":93,"CS":87,"Statistics":88,"English":92,"attendance":97},
    {"id":8,"name":"Bilal Iqbal","Math":58,"Data Science":64,"CS":61,"Statistics":59,"English":66,"attendance":78},
    {"id":9,"name":"Hira Aslam","Math":83,"Data Science":86,"CS":90,"Statistics":80,"English":84,"attendance":93},
    {"id":10,"name":"Hamza Sheikh","Math":69,"Data Science":75,"CS":72,"Statistics":68,"English":77,"attendance":86}
]

conn = sqlite3.connect(DB_PATH)
cur = conn.cursor()
cur.execute("DROP TABLE IF EXISTS students")
cur.execute("""
CREATE TABLE students (
    id INTEGER PRIMARY KEY,
    name TEXT,
    Math INTEGER,
    "Data Science" INTEGER,
    CS INTEGER,
    Statistics INTEGER,
    English INTEGER,
    attendance INTEGER
)
""")
for s in students:
    cur.execute("INSERT INTO students VALUES (?,?,?,?,?,?,?,?)", (s["id"], s["name"], s["Math"], s["Data Science"], s["CS"], s["Statistics"], s["English"], s["attendance"]))
conn.commit()
conn.close()
print("SQLite database created at", DB_PATH)
