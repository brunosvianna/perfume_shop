import {
  ExecArgs,
  ContainerRegistrationKeys,
  Modules,
} from '@medusajs/framework/types';
import {
  createApiKeysWorkflow,
  createProductCategoriesWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateStoresWorkflow,
} from '@medusajs/medusa/core-flows';

export default async function seed({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const remoteLink = container.resolve(ContainerRegistrationKeys.REMOTE_LINK);
  const storeModuleService = container.resolve(Modules.STORE);

  const countries = ['br'];

  logger.info('▸ Atualizando store padrão para BRL…');
  const [store] = await storeModuleService.listStores();
  let defaultSalesChannel = await container
    .resolve(Modules.SALES_CHANNEL)
    .listSalesChannels({ name: 'Maison des Parfums' });

  if (!defaultSalesChannel.length) {
    const { result } = await createSalesChannelsWorkflow(container).run({
      input: { salesChannelsData: [{ name: 'Maison des Parfums' }] },
    });
    defaultSalesChannel = result;
  }

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        supported_currencies: [
          { currency_code: 'brl', is_default: true },
          { currency_code: 'usd', is_default: false },
        ],
        default_sales_channel_id: defaultSalesChannel[0].id,
      },
    },
  });

  logger.info('▸ Criando região Brasil…');
  await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: 'Brasil',
          currency_code: 'brl',
          countries,
          payment_providers: ['pp_system_default'],
        },
      ],
    },
  });

  logger.info('▸ Criando localização de estoque…');
  const { result: stockLocationResult } = await createStockLocationsWorkflow(container).run({
    input: {
      locations: [
        {
          name: 'Centro de Distribuição',
          address: { city: 'São Paulo', country_code: 'BR', address_1: '' },
        },
      ],
    },
  });
  const stockLocation = stockLocationResult[0];

  await remoteLink.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_provider_id: 'manual_manual' },
  });

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel[0].id],
    },
  });

  logger.info('▸ Criando perfis de envio…');
  const { result: shippingProfileResult } = await createShippingProfilesWorkflow(container).run({
    input: {
      data: [{ name: 'Padrão', type: 'default' }],
    },
  });
  const shippingProfile = shippingProfileResult[0];

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: 'Envio Padrão',
        price_type: 'flat',
        provider_id: 'manual_manual',
        service_zone_id: '',
        shipping_profile_id: shippingProfile.id,
        type: { label: 'Padrão', description: 'Envio padrão', code: 'standard' },
        prices: [{ currency_code: 'brl', amount: 2500 }],
        rules: [
          { attribute: 'enabled_in_store', value: 'true', operator: 'eq' },
          { attribute: 'is_return', value: 'false', operator: 'eq' },
        ],
      },
    ],
  });

  logger.info('▸ Criando categorias iniciais…');
  await createProductCategoriesWorkflow(container).run({
    input: {
      product_categories: [
        { name: 'Masculinos', handle: 'masculinos', is_active: true },
        { name: 'Femininos', handle: 'femininos', is_active: true },
        { name: 'Unissex', handle: 'unissex', is_active: true },
        { name: 'Árabes', handle: 'arabes', is_active: true },
        { name: 'Importados', handle: 'importados', is_active: true },
        { name: 'Nicho', handle: 'nicho', is_active: true },
      ],
    },
  });

  logger.info('▸ Criando publishable API key da loja…');
  const { result: apiKeyResult } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        {
          title: 'Storefront key',
          type: 'publishable',
          created_by: '',
        },
      ],
    },
  });
  const publishableApiKey = apiKeyResult[0];

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel[0].id],
    },
  });

  logger.info('');
  logger.info('✓ Seed concluído.');
  logger.info('');
  logger.info('  Publishable API key para o storefront:');
  logger.info(`  ${publishableApiKey.token}`);
  logger.info('');
  logger.info('  Cole em apps/storefront/.env como NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY');
}
