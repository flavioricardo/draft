<?php
/**
 * Title: 404
 * Slug: draft-blocks/hidden-404
 * Inserter: no
 *
 * @package Draft_Blocks
 */

?>
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading"><?php esc_html_e( 'Page not found', 'draft-blocks' ); ?></h1>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p><?php esc_html_e( 'The page you are looking for does not exist or has moved. Try a search.', 'draft-blocks' ); ?></p>
<!-- /wp:paragraph -->

<!-- wp:search {"label":"<?php echo esc_attr_x( 'Search', 'search form label', 'draft-blocks' ); ?>","showLabel":false,"buttonText":"<?php echo esc_attr_x( 'Search', 'search button text', 'draft-blocks' ); ?>"} /-->
