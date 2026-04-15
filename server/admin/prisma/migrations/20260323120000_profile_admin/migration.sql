-- CreateTable
CREATE TABLE "admin_profile_targets" (
    "id" SERIAL NOT NULL,
    "targetId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nameKey" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_profile_targets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_profile_profiles" (
    "id" SERIAL NOT NULL,
    "profileId" TEXT NOT NULL,
    "targetId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nameKey" TEXT,
    "type" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_profile_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_profile_contexts" (
    "id" SERIAL NOT NULL,
    "contextId" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nameKey" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_profile_contexts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_profile_items" (
    "id" SERIAL NOT NULL,
    "itemId" TEXT NOT NULL,
    "contextId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nameKey" TEXT,
    "score" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_profile_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_profile_targets_targetId_key" ON "admin_profile_targets"("targetId");

-- CreateIndex
CREATE UNIQUE INDEX "admin_profile_profiles_profileId_key" ON "admin_profile_profiles"("profileId");

-- CreateIndex
CREATE INDEX "admin_profile_profiles_targetId_idx" ON "admin_profile_profiles"("targetId");

-- CreateIndex
CREATE UNIQUE INDEX "admin_profile_contexts_contextId_key" ON "admin_profile_contexts"("contextId");

-- CreateIndex
CREATE INDEX "admin_profile_contexts_profileId_idx" ON "admin_profile_contexts"("profileId");

-- CreateIndex
CREATE UNIQUE INDEX "admin_profile_items_itemId_key" ON "admin_profile_items"("itemId");

-- CreateIndex
CREATE INDEX "admin_profile_items_contextId_idx" ON "admin_profile_items"("contextId");

-- AddForeignKey
ALTER TABLE "admin_profile_profiles" ADD CONSTRAINT "admin_profile_profiles_targetId_fkey" FOREIGN KEY ("targetId") REFERENCES "admin_profile_targets"("targetId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "admin_profile_contexts" ADD CONSTRAINT "admin_profile_contexts_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "admin_profile_profiles"("profileId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "admin_profile_items" ADD CONSTRAINT "admin_profile_items_contextId_fkey" FOREIGN KEY ("contextId") REFERENCES "admin_profile_contexts"("contextId") ON DELETE CASCADE ON UPDATE CASCADE;
