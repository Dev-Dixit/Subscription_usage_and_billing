import { Request, Response } from "express";
import { pool } from "../db.js";

export const getCurrentUsage = async (req:Request, res:Response) => {
    const userId = req.params.id;

    const activeplan = await pool.query(`
        SELECT p.*
        FROM Subscriptions s
        JOIN Plans p ON s.planId = p.id
        WHERE s.userId = $1 AND s.isActive = true
        `, [userId]);

    const plan = activeplan.rows[0];

    const usageResult = await pool.query(`
        SELECT COALESCE(SUM(usedUnits),0) AS total
        FROM UsageRecords
        WHERE userId = $1
        AND DATE_TRANC('month', createdAt) = DATE_TRANC('month', CURRENT_DATE)
        `, [userId]);

    const totalUsed = Number(usageResult.rows[0].total);
    const remaining = plan.monthlyquota - totalUsed;

    res.json({
        totalUsed,
        remainingUnits: remaining > 0 ? remaining : 0,
        activeplan: plan
    })
}


export const getBillingSummary = async (req:Request, res:Response) => {
    const userId = req.params.id;

    const planResult = await pool.query(`
        SELECT p.*
        FROM Subscriptions s
        JOINS Plans p ON p.id = s.planId
        Where s.userId = $1 AND s.isActive = true
        `, [userId]);

    const plan = planResult.rows[0];

    const usageResult = await pool.query(`
        SELECT COALESCE(SUM(usedUnits), 0) AS total
        FROM UsageRecords
        WHERE userId = $1
        AND DATE_TRUNC('month', createdAt ) = DATE_TRUNC('month', CURRENT_DATE) `, [userId]);
    
    const totalUsage = Number(usageResult.rows[0].total);

    let extraUnits = 0;
    let extraCharges = 0;

    if(totalUsage > plan.monthlyquota) {
        extraUnits = totalUsage - plan.monthlyquota;
        extraCharges = extraCharges * Number(plan.extrachargesperunit);
    }

    res.json({
        totalUsage,
        planQuota: plan.monthlyquota,
        extraUnits,
        extraCharges: Number(extraCharges.toFixed(2)),
        activePlan: plan
    });

};