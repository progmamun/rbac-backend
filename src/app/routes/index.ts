import { Router } from 'express';
import { CategoryRoutes } from '../modules/category/category.route';
import { BrandRoutes } from '../modules/band/brand.route';
import { BannerRoutes } from '../modules/banner/banner.route';
import { ProductRoutes } from '../modules/product/product.routes';
import { OrderRoutes } from '../modules/order/order.routes';
import { AdminStatsRoutes } from '../modules/meta/meta.route';
import { WebhookRoutes } from '../modules/webhook/webhook.routes';
import { AuthRoutes } from '../modules/auth/auth.route';
import { UserRoutes } from '../modules/user/user.route';
import { AdminRoutes } from '../modules/admin/admin.route';
import { OptionTemplateRoutes } from '../modules/optionTemplate/optionTemplate.route';

type TModuleRoutes = {
  path: string;
  route: Router;
};

const router: Router = Router();

const moduleRoutes: TModuleRoutes[] = [
  {
    path: '/auth',
    route: AuthRoutes,
  },
  {
    path: '/users',
    route: UserRoutes,
  },
  {
    path: '/admins',
    route: AdminRoutes,
  },
  {
    path: '/category',
    route: CategoryRoutes,
  },
  {
    path: '/brand',
    route: BrandRoutes,
  },
  {
    path: '/banner',
    route: BannerRoutes,
  },
  {
    path: '/option-templates',
    route: OptionTemplateRoutes,
  },
  {
    path: '/product',
    route: ProductRoutes,
  },
  {
    path: '/orders',
    route: OrderRoutes,
  },
  {
    path: '/admin-stats',
    route: AdminStatsRoutes,
  },
  {
    path: '/webhook',
    route: WebhookRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
