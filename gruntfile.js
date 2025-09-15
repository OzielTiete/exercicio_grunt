module.exports = function(grunt) {
  // Configuração das tarefas
    grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    less: {
        development: {
        files: {
            'dev/styles/main.css': 'src/styles/main.less'
            }
        }
    },

    uglify: {
        build: {
        files: {
            'dist/scripts/main.min.js': ['src/scripts/main.js']
            }
        }
    }
    });

  // Carregar plugins
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');

  // Registrar tarefas
    grunt.registerTask('default', ['less', 'uglify']);
};
