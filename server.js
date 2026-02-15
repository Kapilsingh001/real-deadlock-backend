import express from "express";
import cors from "cors";
import si from "systeminformation";

const app = express();

app.use(cors());
app.use(express.json());

// GET real running processes
app.get("/api/processes", async (req, res) => {

    try {

        const data = await si.processes();

        // Send limited fields only
        const processes = data.list.slice(0, 15).map(p => ({
            pid: p.pid,
            name: p.name,
            cpu: p.cpu,
            memory: p.memRss
        }));

        res.json(processes);

    } catch(err) {
        res.status(500).json({ error: "Failed to fetch processes"});
    }

});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
