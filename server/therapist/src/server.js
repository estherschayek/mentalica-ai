import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { createPool, ensureSchema, SCHEMA, TABLE } from "./db.js";
import { registrationBodySchema } from "./validation.js";

const PORT = Number(process.env.PORT || 4000, 10);

async function main() {
  const pool = createPool();
  await ensureSchema(pool);

  const app = express();
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) || [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
      ],
      credentials: true,
    })
  );
  app.use(express.json({ limit: "12mb" }));

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/therapist-registrations", async (req, res) => {
    const parsed = registrationBodySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "validation_error",
        details: parsed.error.flatten(),
      });
    }

    const b = parsed.data;
    const fullSession =
      b.fullSessionPrice === "" || b.fullSessionPrice === undefined || b.fullSessionPrice === null
        ? null
        : Number(b.fullSessionPrice);
    const shortSession =
      b.shortSessionPrice === "" ||
      b.shortSessionPrice === undefined ||
      b.shortSessionPrice === null
        ? null
        : Number(b.shortSessionPrice);

    if (fullSession !== null && Number.isNaN(fullSession)) {
      return res.status(400).json({ error: "invalid_full_session_price" });
    }
    if (shortSession !== null && Number.isNaN(shortSession)) {
      return res.status(400).json({ error: "invalid_short_session_price" });
    }

    const passwordHash = await bcrypt.hash(b.password, 10);

    try {
      const result = await pool.query(
        `
        INSERT INTO ${SCHEMA}.${TABLE} (
          first_name, last_name, country_code, phone, organization, country, city,
          email, password_hash, education, academic_degree, years_experience, certification_no,
          specializations, methodologies, languages, currency, full_session_price, short_session_price,
          video_chat, chat_routers_builder, group_facilitator, profile_photo_base64
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23
        )
        RETURNING id, created_at
        `,
        [
          b.firstName.trim(),
          b.lastName.trim(),
          b.countryCode,
          b.phone,
          b.organization?.trim() || null,
          b.country,
          b.city?.trim() || null,
          b.email.trim().toLowerCase(),
          passwordHash,
          b.education.trim(),
          b.academicDegree,
          b.yearsExperience,
          b.certificationNo?.trim() || null,
          b.specializations,
          b.methodologies,
          b.languages,
          b.currency || null,
          fullSession,
          shortSession,
          b.videoChat,
          b.chatRoutersBuilder,
          b.groupFacilitator,
          b.profilePhotoBase64 || null,
        ]
      );

      return res.status(201).json({
        id: result.rows[0].id,
        createdAt: result.rows[0].created_at,
      });
    } catch (e) {
      if (e.code === "23505") {
        return res.status(409).json({ error: "email_already_registered" });
      }
      console.error(e);
      return res.status(500).json({ error: "server_error" });
    }
  });

  app.listen(PORT, () => {
    console.log(`Therapist registration API listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
