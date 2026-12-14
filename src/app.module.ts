import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { Module } from '@nestjs/common';
import { PrismaModule } from './core/database/prisma.module.js';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { RolesModule } from './modules/roles/roles.module.js';
import { DepartmentsModule } from './modules/departments/departments.module.js';
import { BranchesModule } from './modules/branches/branches.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ProvincesModule } from './modules/provinces/provinces.module.js';
import { DistrictsModule } from './modules/districts/districts.module.js';
import { VillagesModule } from './modules/villages/villages.module.js';
import { ServiceCentersModule } from './modules/service-centers/service-center.module.js';
import { OrganizationsModule } from './modules/organization-structures/organization-structures.module.js';
import { VisionMissionModule } from './modules/vision-missions/vision-missions.module.js';
import { ElectricalKnowledgeModule } from './modules/electrical-knowledge/electrical-knowledge.module.js';
import { MagazinesModule } from './modules/magazines/magazines.module.js';
import { NewsCategoriesModule } from './modules/news-categories/news-categories.module.js';
import { NewsModule } from './modules/news/news.module.js';
import { NewsTagModule } from './modules/news-tags/news-tag.module.js';
import { LegislationsModule } from './modules/legislations/legislations.module.js';
import { ElectricityTariffsModule } from './modules/electricity-tariffs/electricity-tariffs.module.js';
import { TariffCategoriesModule } from './modules/tariff-categories/tariff-categories.module.js';
import { TariffSchedulesModule } from './modules/tariff-schedules/tariff-schedules.module.js';
import { ApplianceCategoriesModule } from './modules/appliance-categories/appliance-categories.module.js';
import { AppliancePresetsModule } from './modules/appliance-presets/appliance-presets.module.js';
import { SavingTemplatesModule } from './modules/saving-templates/saving-templates.module.js';
import { ElectricityCalculatorModule } from './modules/electricity-calculator/electricity-calculator.module.js';
import { ProcurementsModule } from './modules/procurements/procurements.module.js';
import { PositionsModule } from './modules/positions/positions.module.js';
import { JobPostingsModule } from './modules/job-postings/job-postings.module.js';
import { CarouselsModule } from './modules/carousels/carousels.module.js';
import { CommentsModule } from './modules/comments/comments.module.js';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        name: 'default',
        ttl: 60_000,
        limit: 120
      }
    ]),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    RolesModule,
    DepartmentsModule,
    BranchesModule,
    ProvincesModule,
    DistrictsModule,
    VillagesModule,
    ServiceCentersModule,
    OrganizationsModule,
    VisionMissionModule,
    ElectricalKnowledgeModule,
    MagazinesModule,
    NewsCategoriesModule,
    NewsModule,
    NewsTagModule,
    LegislationsModule,
    ElectricityTariffsModule,
    TariffCategoriesModule,
    TariffSchedulesModule,
    ApplianceCategoriesModule,
    AppliancePresetsModule,
    SavingTemplatesModule,
    ElectricityCalculatorModule,
    ProcurementsModule,
    PositionsModule,
    JobPostingsModule,
    CarouselsModule,
    CommentsModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    }
  ],
})
export class AppModule { }
