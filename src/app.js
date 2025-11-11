import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("🎓 Student Management API is running...");
});

// Routes
app.use("/students", studentRoutes);
app.use("/courses", courseRoutes);

//SIMPLE CSV EXPORT 
app.get('/export-csv', async (req, res) => {
  const students = await Student.find({}).lean();
  
  let csv = "Name,Class,Gender,Reg Number,Phone\n";
  students.forEach(s => {
    csv += `"${s.name || ''}","${s.class || ''}","${s.gender || ''}","${s.regNumber || s.id || ''}","${s.phone || ''}"\n`;
  });

  res.header('Content-Type', 'text/csv');
  res.attachment('Students_List.csv');
  res.send(csv);
});


app.get('/stats', (req, res) => res.sendFile(__dirname + '/stats.html'));

app.get('/api/total', async (req, res) => {
  const total = await Student.countDocuments();
  res.json({ total });
});

app.get('/export-csv', async (req, res) => {
  const students = await Student.find({}).lean();
  let csv = "Name,Class,Gender,Reg No,Phone\n";
  students.forEach(s => {
    csv += `"${(s.name||'').replace(/"/g,'')}","${s.class||''}","${s.gender||''}","${s.regNumber||s.id||''}","${s.phone||''}"\n`;
  });
  res.header('Content-Type', 'text/csv');
  res.attachment('All_Students.csv');
  res.send(csv);
});

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
