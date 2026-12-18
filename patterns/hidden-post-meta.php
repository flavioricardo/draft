<?php
/**
 * Title: Post meta
 * Slug: draft-blocks/hidden-post-meta
 * Inserter: no
 *
 * @package Draft_Blocks
 */

?>
<!-- wp:group {"style":{"spacing":{"blockGap":"0.3em"}},"textColor":"muted","fontSize":"small","layout":{"type":"flex","flexWrap":"wrap"}} -->
<div class="wp-block-group has-muted-color has-text-color has-small-font-size">
	<!-- wp:post-date /-->

	<!-- wp:paragraph -->
	<p><?php echo esc_html_x( 'by', 'post author prefix', 'draft-blocks' ); ?></p>
	<!-- /wp:paragraph -->

	<!-- wp:post-author-name {"isLink":true} /-->

	<!-- wp:post-terms {"term":"category","prefix":"<?php /* translators: Keep the trailing space: it separates the prefix from the category names. */ echo esc_attr_x( 'in ', 'post category prefix', 'draft-blocks' ); ?>"} /-->
</div>
<!-- /wp:group -->
