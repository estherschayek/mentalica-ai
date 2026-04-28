-- CreateTable
CREATE TABLE "admin_prompt_groups" (
    "id" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "number" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isCancelled" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_prompt_groups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_prompts" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "number" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "contentNumber" TEXT NOT NULL,
    "isCancelled" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_prompts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_prompt_groups_position_key" ON "admin_prompt_groups"("position");

-- CreateIndex
CREATE UNIQUE INDEX "admin_prompts_groupId_position_key" ON "admin_prompts"("groupId", "position");

-- CreateIndex
CREATE INDEX "admin_prompts_groupId_idx" ON "admin_prompts"("groupId");

-- AddForeignKey
ALTER TABLE "admin_prompts" ADD CONSTRAINT "admin_prompts_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "admin_prompt_groups"("id") ON DELETE CASCADE ON UPDATE CASCADE;
