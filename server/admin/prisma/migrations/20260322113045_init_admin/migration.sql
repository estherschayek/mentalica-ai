-- CreateTable
CREATE TABLE "need" (
    "id" SERIAL NOT NULL,
    "needId" TEXT NOT NULL,
    "needDescription" TEXT NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "need_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "emotion" (
    "id" SERIAL NOT NULL,
    "emotionId" TEXT NOT NULL,
    "emotionDescription" TEXT NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "emotion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "distress_type" (
    "id" SERIAL NOT NULL,
    "distressTypeId" TEXT NOT NULL,
    "distressDescription" TEXT NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "distress_type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "node_type" (
    "id" SERIAL NOT NULL,
    "nodeTypeId" TEXT NOT NULL,
    "nodeDescription" TEXT NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "node_type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "age_group" (
    "id" SERIAL NOT NULL,
    "ageGroupId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "fromYear" INTEGER NOT NULL,
    "toYear" INTEGER NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT "age_group_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gender" (
    "id" SERIAL NOT NULL,
    "genId" TEXT NOT NULL,
    "genderName" TEXT NOT NULL,
    "noOfUsers" INTEGER NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "gender_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "methodology" (
    "id" SERIAL NOT NULL,
    "mthId" TEXT NOT NULL,
    "methodologyName" TEXT NOT NULL,
    "noOfPractitioners" INTEGER NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "methodology_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "specialization" (
    "id" SERIAL NOT NULL,
    "specId" TEXT NOT NULL,
    "specializationName" TEXT NOT NULL,
    "noOfProfessionals" INTEGER NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "specialization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "institution" (
    "id" SERIAL NOT NULL,
    "instId" TEXT NOT NULL,
    "institutionName" TEXT NOT NULL,
    "noOfTherapists" INTEGER NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "institution_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "organization" (
    "id" SERIAL NOT NULL,
    "orgId" TEXT NOT NULL,
    "organizationDescription" TEXT NOT NULL,
    "noOfUsers" INTEGER NOT NULL,
    "lastActivityDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "organization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "text_about" (
    "id" SERIAL NOT NULL,
    "textNumber" INTEGER NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "content" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "text_about_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "text_faq" (
    "id" SERIAL NOT NULL,
    "textNumber" INTEGER NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "content" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "text_faq_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "text_starter" (
    "id" SERIAL NOT NULL,
    "textNumber" INTEGER NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "content" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "text_starter_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "text_chat_disclaimer" (
    "id" SERIAL NOT NULL,
    "textNumber" INTEGER NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "content" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "text_chat_disclaimer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "text_group_disclaimer" (
    "id" SERIAL NOT NULL,
    "textNumber" INTEGER NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "content" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "text_group_disclaimer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "text_group_rules" (
    "id" SERIAL NOT NULL,
    "textNumber" INTEGER NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "content" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "text_group_rules_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "need_needId_key" ON "need"("needId");

-- CreateIndex
CREATE UNIQUE INDEX "emotion_emotionId_key" ON "emotion"("emotionId");

-- CreateIndex
CREATE UNIQUE INDEX "distress_type_distressTypeId_key" ON "distress_type"("distressTypeId");

-- CreateIndex
CREATE UNIQUE INDEX "node_type_nodeTypeId_key" ON "node_type"("nodeTypeId");

-- CreateIndex
CREATE UNIQUE INDEX "age_group_ageGroupId_key" ON "age_group"("ageGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "gender_genId_key" ON "gender"("genId");

-- CreateIndex
CREATE UNIQUE INDEX "methodology_mthId_key" ON "methodology"("mthId");

-- CreateIndex
CREATE UNIQUE INDEX "specialization_specId_key" ON "specialization"("specId");

-- CreateIndex
CREATE UNIQUE INDEX "institution_instId_key" ON "institution"("instId");

-- CreateIndex
CREATE UNIQUE INDEX "organization_orgId_key" ON "organization"("orgId");

-- CreateIndex
CREATE UNIQUE INDEX "text_about_textNumber_key" ON "text_about"("textNumber");

-- CreateIndex
CREATE UNIQUE INDEX "text_faq_textNumber_key" ON "text_faq"("textNumber");

-- CreateIndex
CREATE UNIQUE INDEX "text_starter_textNumber_key" ON "text_starter"("textNumber");

-- CreateIndex
CREATE UNIQUE INDEX "text_chat_disclaimer_textNumber_key" ON "text_chat_disclaimer"("textNumber");

-- CreateIndex
CREATE UNIQUE INDEX "text_group_disclaimer_textNumber_key" ON "text_group_disclaimer"("textNumber");

-- CreateIndex
CREATE UNIQUE INDEX "text_group_rules_textNumber_key" ON "text_group_rules"("textNumber");
