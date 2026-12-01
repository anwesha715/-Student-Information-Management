STUDENT INFORMATION PORTAL - HOW TO RUN

1. Extract the ZIP file.
2. Open the extracted "student-portal-assignment" folder in VS Code.
3. Open Terminal > New Terminal.
4. Make sure the terminal is in the folder containing package.json.
5. Run: npm install
6. Run: npm run dev
7. Open the Local URL shown in the terminal (usually http://localhost:5173).

To create a production build, run: npm run build

PROJECT COMPONENTS
- App: parent component; stores search and sort state and passes data through props.
- Header: reusable page header.
- StudentList: receives the student array and passes each student to StudentCard.
- StudentCard: reusable card showing one student's information.
- Footer: page footer.
- src/data/students.js: sample student data. Edit this file to change names, roll numbers, departments, semesters, CGPAs and photos.

The student portraits are local SVG illustrations, so the page does not depend on external photo websites.
