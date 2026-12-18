<?php
/**
 * Title: Footer
 * Slug: draft-blocks/footer
 * Categories: footer
 * Block Types: core/template-part/footer
 * Description: Copyright line with the current year and site name, and a WordPress credit.
 *
 * @package Draft_Blocks
 */

?>
<!-- wp:group {"align":"full","style":{"spacing":{"padding":{"top":"var:preset|spacing|60","bottom":"var:preset|spacing|60"}}},"backgroundColor":"subtle","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-subtle-background-color has-background" style="padding-top:var(--wp--preset--spacing--60);padding-bottom:var(--wp--preset--spacing--60)">
	<!-- wp:group {"align":"wide","layout":{"type":"flex","flexWrap":"wrap","justifyContent":"space-between"}} -->
	<div class="wp-block-group alignwide">
		<!-- wp:paragraph {"fontSize":"small"} -->
		<p class="has-small-font-size"><?php echo esc_html( sprintf( /* translators: 1: current year, 2: site name. */ __( '© %1$s %2$s', 'draft-blocks' ), wp_date( 'Y' ), get_bloginfo( 'name' ) ) ); ?></p>
		<!-- /wp:paragraph -->

		<!-- wp:paragraph {"textColor":"muted","fontSize":"small"} -->
		<p class="has-muted-color has-text-color has-small-font-size"><?php echo wp_kses_post( sprintf( /* translators: %s: WordPress link. */ esc_html__( 'Proudly powered by %s', 'draft-blocks' ), '<a href="https://wordpress.org">WordPress</a>' ) ); ?></p>
		<!-- /wp:paragraph -->
	</div>
	<!-- /wp:group -->
</div>
<!-- /wp:group -->
