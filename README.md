# Estamparei Studio

Catálogo: https://estamparei.mamadesign.com.br

Editor de etiquetas preservado: https://estamparei.mamadesign.com.br/editor/

Site estático publicado pelo GitHub Pages a partir da raiz de main. Não precisa de build.

Supabase: projeto estamparei-studio (yewcxileuatbahznpbez). A tabela catalog_collections tem 35 coleções e permite somente leitura pública. O arquivo catalog-sync.js carrega os dados e mantém collections.js como alternativa se a conexão falhar. As imagens ficam em assets/.

Pedidos e dados de personalização continuam no navegador e seguem para o WhatsApp. O número de atendimento ainda precisa ser definido; por enquanto o WhatsApp pede a escolha do contato.

Para atualizar coleções, editar registros no Supabase e manter collections.js e as imagens correspondentes atualizados neste repositório. Não incluir chaves secretas: o site usa apenas a chave pública publishable.
