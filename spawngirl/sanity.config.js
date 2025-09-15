import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'spawngirl',

  projectId: 'tisp94n2',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
	types:[

	{
		title:"Portfolio Item",
		name:"portfolioItem",
		type:"document",
		fields: [ 
			
			{ title: "Alt text", name:"alt", type:"string" },

			{ title: "Image Small", name:"imgSmall", type:"image" },
			
			{ title: "Image Full", name:"imgFull", type:"image" } 
			
			 ]
	}		

	]
  },

})
