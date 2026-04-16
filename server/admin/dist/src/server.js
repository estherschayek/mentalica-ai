"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const prisma_1 = require("./prisma");
const app = (0, express_1.default)();
app.use(express_1.default.json());
const corsOrigins = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(",").map((s) => s.trim()).filter(Boolean)
    : [];
app.use((0, cors_1.default)({
    origin: corsOrigins.length > 0 ? corsOrigins : true,
    credentials: true,
}));
const dataResources = [
    {
        path: "organizations",
        model: "organization",
        idField: "orgId",
        idPrefix: "ORG",
        buildPayload: (body) => {
            const organizationDescription = typeof body.organizationDescription === "string" ? body.organizationDescription : String(body.description ?? "");
            const noOfUsers = typeof body.noOfUsers === "number" ? body.noOfUsers : Number(body.numberOfUsers ?? 0);
            if (!organizationDescription || Number.isNaN(noOfUsers))
                return null;
            return { organizationDescription, noOfUsers };
        },
        mapResponse: (d) => ({ id: d.orgId, description: d.organizationDescription, numberOfUsers: d.noOfUsers, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "institutions",
        model: "institution",
        idField: "instId",
        idPrefix: "INST",
        buildPayload: (body) => {
            const institutionName = typeof body.institutionName === "string" ? body.institutionName : String(body.name ?? "");
            const noOfTherapists = typeof body.noOfTherapists === "number" ? body.noOfTherapists : Number(body.numberOfTherapists ?? 0);
            if (!institutionName || Number.isNaN(noOfTherapists))
                return null;
            return { institutionName, noOfTherapists };
        },
        mapResponse: (d) => ({ id: d.instId, name: d.institutionName, numberOfTherapists: d.noOfTherapists, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "specializations",
        model: "specialization",
        idField: "specId",
        idPrefix: "SPEC",
        buildPayload: (body) => {
            const specializationName = typeof body.specializationName === "string" ? body.specializationName : String(body.name ?? "");
            const noOfProfessionals = typeof body.noOfProfessionals === "number" ? body.noOfProfessionals : Number(body.numberOfProfessionals ?? 0);
            if (!specializationName || Number.isNaN(noOfProfessionals))
                return null;
            return { specializationName, noOfProfessionals };
        },
        mapResponse: (d) => ({ id: d.specId, name: d.specializationName, numberOfProfessionals: d.noOfProfessionals, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "methodologies",
        model: "methodology",
        idField: "mthId",
        idPrefix: "MTH",
        buildPayload: (body) => {
            const methodologyName = typeof body.methodologyName === "string" ? body.methodologyName : String(body.name ?? "");
            const noOfPractitioners = typeof body.noOfPractitioners === "number" ? body.noOfPractitioners : Number(body.numberOfPractitioners ?? 0);
            if (!methodologyName || Number.isNaN(noOfPractitioners))
                return null;
            return { methodologyName, noOfPractitioners };
        },
        mapResponse: (d) => ({ id: d.mthId, name: d.methodologyName, numberOfPractitioners: d.noOfPractitioners, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "genders",
        model: "gender",
        idField: "genId",
        idPrefix: "GEN",
        buildPayload: (body) => {
            const genderName = typeof body.genderName === "string" ? body.genderName : String(body.name ?? "");
            const noOfUsers = typeof body.noOfUsers === "number" ? body.noOfUsers : Number(body.numberOfUsers ?? 0);
            if (!genderName || Number.isNaN(noOfUsers))
                return null;
            return { genderName, noOfUsers };
        },
        mapResponse: (d) => ({ id: d.genId, name: d.genderName, numberOfUsers: d.noOfUsers, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "age-groups",
        model: "ageGroup",
        idField: "ageGroupId",
        idPrefix: "AGE",
        buildPayload: (body) => {
            const description = String(body.description ?? "");
            const fromYear = Number(body.fromYear);
            const toYear = Number(body.toYear);
            if (!description || Number.isNaN(fromYear) || Number.isNaN(toYear))
                return null;
            return { description, fromYear, toYear };
        },
        mapResponse: (d) => ({ id: d.ageGroupId, description: d.description, fromYear: d.fromYear, toYear: d.toYear, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "node-types",
        model: "nodeType",
        idField: "nodeTypeId",
        idPrefix: "NT",
        buildPayload: (body) => {
            const nodeDescription = typeof body.nodeDescription === "string" ? body.nodeDescription : String(body.description ?? "");
            if (!nodeDescription)
                return null;
            return { nodeDescription };
        },
        mapResponse: (d) => ({ id: d.nodeTypeId, description: d.nodeDescription, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "distress-types",
        model: "distressType",
        idField: "distressTypeId",
        idPrefix: "DST",
        buildPayload: (body) => {
            const distressDescription = typeof body.distressDescription === "string" ? body.distressDescription : String(body.description ?? "");
            if (!distressDescription)
                return null;
            return { id: body.id, distressDescription };
        },
        mapResponse: (d) => ({ id: d.distressTypeId, description: d.distressDescription, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "emotions",
        model: "emotion",
        idField: "emotionId",
        idPrefix: "EMO",
        buildPayload: (body) => {
            const emotionDescription = typeof body.emotionDescription === "string" ? body.emotionDescription : String(body.description ?? "");
            if (!emotionDescription)
                return null;
            return { emotionDescription };
        },
        mapResponse: (d) => ({ id: d.emotionId, description: d.emotionDescription, lastActivityDate: d.lastActivityDate }),
    },
    {
        path: "needs",
        model: "need",
        idField: "needId",
        idPrefix: "NEED",
        buildPayload: (body) => {
            const needDescription = typeof body.needDescription === "string" ? body.needDescription : String(body.description ?? "");
            if (!needDescription)
                return null;
            return { needDescription };
        },
        mapResponse: (d) => ({ id: d.needId, description: d.needDescription, lastActivityDate: d.lastActivityDate }),
    },
];
for (const cfg of dataResources) {
    app.get(`/api/admin/${cfg.path}`, async (_req, res) => {
        try {
            const rows = await prisma_1.prisma[cfg.model].findMany({ orderBy: { lastActivityDate: "desc" } });
            res.json(rows.map(cfg.mapResponse));
        }
        catch (e) {
            console.error(`GET /api/admin/${cfg.path}`, e);
            res.status(500).json({ error: `Failed to fetch ${cfg.path}` });
        }
    });
    app.post(`/api/admin/${cfg.path}`, async (req, res) => {
        try {
            const payload = cfg.buildPayload(req.body || {});
            if (!payload)
                return res.status(400).json({ error: "Invalid payload" });
            const count = await prisma_1.prisma[cfg.model].count();
            const entityId = `${cfg.idPrefix}-${String(count + 1).padStart(3, "0")}`;
            const row = await prisma_1.prisma[cfg.model].create({
                data: { ...payload, [cfg.idField]: entityId, lastActivityDate: new Date() },
            });
            res.json(cfg.mapResponse(row));
        }
        catch (e) {
            console.error(`POST /api/admin/${cfg.path}`, e);
            res.status(500).json({ error: `Failed to create ${cfg.path}` });
        }
    });
    app.put(`/api/admin/${cfg.path}/:id`, async (req, res) => {
        try {
            const payload = cfg.buildPayload(req.body || {});
            if (!payload)
                return res.status(400).json({ error: "Invalid payload" });
            const row = await prisma_1.prisma[cfg.model].update({
                where: { [cfg.idField]: req.params.id },
                data: { ...payload, lastActivityDate: new Date() },
            });
            res.json(cfg.mapResponse(row));
        }
        catch (e) {
            if (e?.code === "P2025")
                return res.status(404).json({ error: "Not found" });
            console.error(`PUT /api/admin/${cfg.path}/:id`, e);
            res.status(500).json({ error: `Failed to update ${cfg.path}` });
        }
    });
    app.delete(`/api/admin/${cfg.path}/:id`, async (req, res) => {
        try {
            await prisma_1.prisma[cfg.model].delete({ where: { [cfg.idField]: req.params.id } });
            res.json({ success: true });
        }
        catch (e) {
            if (e?.code === "P2025")
                return res.status(404).json({ error: "Not found" });
            console.error(`DELETE /api/admin/${cfg.path}/:id`, e);
            res.status(500).json({ error: `Failed to delete ${cfg.path}` });
        }
    });
}
const textMap = {
    about: "textAbout",
    faq: "textFaq",
    starter: "textStarter",
    "chat-disclaimer": "textChatDisclaimer",
    "group-disclaimer": "textGroupDisclaimer",
    "group-rules": "textGroupRules",
};
for (const [category, model] of Object.entries(textMap)) {
    app.get(`/api/admin/text-items/${category}`, async (_req, res) => {
        try {
            const rows = await prisma_1.prisma[model].findMany({ orderBy: { textNumber: "asc" } });
            res.json(rows.map((r) => ({ textNumber: r.textNumber, description: r.description ?? "", content: r.content ?? "" })));
        }
        catch (e) {
            console.error(`GET /api/admin/text-items/${category}`, e);
            res.status(500).json({ error: "Failed to fetch text items" });
        }
    });
    app.post(`/api/admin/text-items/${category}`, async (req, res) => {
        try {
            const textNumber = Number(req.body?.textNumber);
            const description = String(req.body?.description ?? "");
            const content = String(req.body?.content ?? "");
            if (Number.isNaN(textNumber) || textNumber < 1) {
                return res.status(400).json({ error: "textNumber is required" });
            }
            const row = await prisma_1.prisma[model].upsert({
                where: { textNumber },
                update: { description, content },
                create: { textNumber, description, content },
            });
            res.json({ textNumber: row.textNumber, description: row.description, content: row.content });
        }
        catch (e) {
            console.error(`POST /api/admin/text-items/${category}`, e);
            res.status(500).json({ error: "Failed to save text item" });
        }
    });
}
app.get("/api/admin/profile-admin/tree", async (_req, res) => {
    try {
        const targets = await prisma_1.prisma.profileTarget.findMany({
            orderBy: { createdAt: "asc" },
            include: {
                profiles: {
                    orderBy: { createdAt: "asc" },
                    include: {
                        contexts: {
                            orderBy: { createdAt: "asc" },
                            include: { items: { orderBy: { createdAt: "asc" } } },
                        },
                    },
                },
            },
        });
        res.json(targets.map((target) => ({
            id: target.targetId,
            name: target.name,
            nameKey: target.nameKey ?? undefined,
            profiles: target.profiles.map((profile) => ({
                id: profile.profileId,
                name: profile.name,
                nameKey: profile.nameKey ?? undefined,
                type: profile.type,
                contexts: profile.contexts.map((context) => ({
                    id: context.contextId,
                    name: context.name,
                    nameKey: context.nameKey ?? undefined,
                    items: context.items.map((item) => ({
                        id: item.itemId,
                        name: item.name,
                        nameKey: item.nameKey ?? undefined,
                        score: item.score,
                    })),
                })),
            })),
        })));
    }
    catch (e) {
        console.error("GET /api/admin/profile-admin/tree", e);
        res.status(500).json({ error: "Failed to fetch profile tree" });
    }
});
app.post("/api/admin/profile-admin/targets", async (req, res) => {
    try {
        const name = String(req.body?.name ?? "").trim();
        const nameKey = typeof req.body?.nameKey === "string" ? req.body.nameKey.trim() : null;
        if (!name)
            return res.status(400).json({ error: "name is required" });
        const targetId = `TGT-${crypto.randomUUID()}`;
        const doc = await prisma_1.prisma.profileTarget.create({ data: { targetId, name, nameKey } });
        res.json({ id: doc.targetId, name: doc.name, nameKey: doc.nameKey ?? undefined, profiles: [] });
    }
    catch (e) {
        console.error("POST /api/admin/profile-admin/targets", e);
        res.status(500).json({ error: "Failed to create target" });
    }
});
app.put("/api/admin/profile-admin/targets/:targetId", async (req, res) => {
    try {
        const name = String(req.body?.name ?? "").trim();
        const nameKey = typeof req.body?.nameKey === "string" ? req.body.nameKey.trim() : null;
        if (!name)
            return res.status(400).json({ error: "name is required" });
        const doc = await prisma_1.prisma.profileTarget.update({
            where: { targetId: req.params.targetId },
            data: { name, nameKey },
        });
        res.json({ id: doc.targetId, name: doc.name, nameKey: doc.nameKey ?? undefined });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Target not found" });
        console.error("PUT /api/admin/profile-admin/targets/:targetId", e);
        res.status(500).json({ error: "Failed to update target" });
    }
});
app.delete("/api/admin/profile-admin/targets/:targetId", async (req, res) => {
    try {
        await prisma_1.prisma.profileTarget.delete({ where: { targetId: req.params.targetId } });
        res.json({ success: true });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Target not found" });
        console.error("DELETE /api/admin/profile-admin/targets/:targetId", e);
        res.status(500).json({ error: "Failed to delete target" });
    }
});
app.post("/api/admin/profile-admin/profiles", async (req, res) => {
    try {
        const targetId = String(req.body?.targetId ?? "");
        const name = String(req.body?.name ?? "").trim();
        const type = req.body?.type === "group" ? "group" : "personal";
        const nameKey = typeof req.body?.nameKey === "string" ? req.body.nameKey.trim() : null;
        if (!targetId || !name)
            return res.status(400).json({ error: "targetId and name are required" });
        const profileId = `PRF-${crypto.randomUUID()}`;
        const doc = await prisma_1.prisma.profileProfile.create({ data: { profileId, targetId, name, type, nameKey } });
        res.json({ id: doc.profileId, name: doc.name, nameKey: doc.nameKey ?? undefined, type: doc.type, contexts: [] });
    }
    catch (e) {
        if (e?.code === "P2003")
            return res.status(404).json({ error: "Target not found" });
        console.error("POST /api/admin/profile-admin/profiles", e);
        res.status(500).json({ error: "Failed to create profile" });
    }
});
app.put("/api/admin/profile-admin/profiles/:profileId", async (req, res) => {
    try {
        const name = String(req.body?.name ?? "").trim();
        const nameKey = typeof req.body?.nameKey === "string" ? req.body.nameKey.trim() : null;
        if (!name)
            return res.status(400).json({ error: "name is required" });
        const doc = await prisma_1.prisma.profileProfile.update({ where: { profileId: req.params.profileId }, data: { name, nameKey } });
        res.json({ id: doc.profileId, name: doc.name, nameKey: doc.nameKey ?? undefined, type: doc.type });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Profile not found" });
        console.error("PUT /api/admin/profile-admin/profiles/:profileId", e);
        res.status(500).json({ error: "Failed to update profile" });
    }
});
app.delete("/api/admin/profile-admin/profiles/:profileId", async (req, res) => {
    try {
        await prisma_1.prisma.profileProfile.delete({ where: { profileId: req.params.profileId } });
        res.json({ success: true });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Profile not found" });
        console.error("DELETE /api/admin/profile-admin/profiles/:profileId", e);
        res.status(500).json({ error: "Failed to delete profile" });
    }
});
app.post("/api/admin/profile-admin/contexts", async (req, res) => {
    try {
        const profileId = String(req.body?.profileId ?? "");
        const name = String(req.body?.name ?? "").trim();
        const nameKey = typeof req.body?.nameKey === "string" ? req.body.nameKey.trim() : null;
        if (!profileId || !name)
            return res.status(400).json({ error: "profileId and name are required" });
        const contextId = `CTX-${crypto.randomUUID()}`;
        const doc = await prisma_1.prisma.profileContext.create({ data: { contextId, profileId, name, nameKey } });
        res.json({ id: doc.contextId, name: doc.name, nameKey: doc.nameKey ?? undefined, items: [] });
    }
    catch (e) {
        if (e?.code === "P2003")
            return res.status(404).json({ error: "Profile not found" });
        console.error("POST /api/admin/profile-admin/contexts", e);
        res.status(500).json({ error: "Failed to create context" });
    }
});
app.put("/api/admin/profile-admin/contexts/:contextId", async (req, res) => {
    try {
        const name = String(req.body?.name ?? "").trim();
        const nameKey = typeof req.body?.nameKey === "string" ? req.body.nameKey.trim() : null;
        if (!name)
            return res.status(400).json({ error: "name is required" });
        const doc = await prisma_1.prisma.profileContext.update({ where: { contextId: req.params.contextId }, data: { name, nameKey } });
        res.json({ id: doc.contextId, name: doc.name, nameKey: doc.nameKey ?? undefined });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Context not found" });
        console.error("PUT /api/admin/profile-admin/contexts/:contextId", e);
        res.status(500).json({ error: "Failed to update context" });
    }
});
app.delete("/api/admin/profile-admin/contexts/:contextId", async (req, res) => {
    try {
        await prisma_1.prisma.profileContext.delete({ where: { contextId: req.params.contextId } });
        res.json({ success: true });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Context not found" });
        console.error("DELETE /api/admin/profile-admin/contexts/:contextId", e);
        res.status(500).json({ error: "Failed to delete context" });
    }
});
app.post("/api/admin/profile-admin/items", async (req, res) => {
    try {
        const contextId = String(req.body?.contextId ?? "");
        const name = String(req.body?.name ?? "").trim();
        const nameKey = typeof req.body?.nameKey === "string" ? req.body.nameKey.trim() : null;
        if (!contextId || !name)
            return res.status(400).json({ error: "contextId and name are required" });
        const itemId = `ITM-${crypto.randomUUID()}`;
        const doc = await prisma_1.prisma.profileItem.create({ data: { itemId, contextId, name, nameKey, score: 0 } });
        res.json({ id: doc.itemId, name: doc.name, nameKey: doc.nameKey ?? undefined, score: doc.score });
    }
    catch (e) {
        if (e?.code === "P2003")
            return res.status(404).json({ error: "Context not found" });
        console.error("POST /api/admin/profile-admin/items", e);
        res.status(500).json({ error: "Failed to create item" });
    }
});
app.put("/api/admin/profile-admin/items/:itemId", async (req, res) => {
    try {
        const score = Number(req.body?.score ?? 0);
        const safeScore = Math.max(0, Math.min(10, Number.isNaN(score) ? 0 : score));
        const doc = await prisma_1.prisma.profileItem.update({ where: { itemId: req.params.itemId }, data: { score: safeScore } });
        res.json({ id: doc.itemId, score: doc.score });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Item not found" });
        console.error("PUT /api/admin/profile-admin/items/:itemId", e);
        res.status(500).json({ error: "Failed to update item" });
    }
});
app.delete("/api/admin/profile-admin/items/:itemId", async (req, res) => {
    try {
        await prisma_1.prisma.profileItem.delete({ where: { itemId: req.params.itemId } });
        res.json({ success: true });
    }
    catch (e) {
        if (e?.code === "P2025")
            return res.status(404).json({ error: "Item not found" });
        console.error("DELETE /api/admin/profile-admin/items/:itemId", e);
        res.status(500).json({ error: "Failed to delete item" });
    }
});
app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});
const port = Number(process.env.BACKEND_PORT || 4000);
app.listen(port, () => {
    console.log(`Backend API running on http://localhost:${port}`);
});
