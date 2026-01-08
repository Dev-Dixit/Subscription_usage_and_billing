import { Request, Response } from "express";
import { pool } from "../db.js"

export const recordUsage = async (req:Request, res:Response) => {
    const {userId, action, usedUnits } = req.body;

    await pool.query(
        "INSERT INTO UsageRecords(userId, action, usedUnits VALUES($1, $2, $3)",
        [userId, action, usedUnits]
    );

    res.json({ message: "Usage recorded successfully" });
}