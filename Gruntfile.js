/**
 * Gruntfile.js
 * Arquivo de configuração do Grunt para automação de tarefas
 *
 * Tarefas disponíveis:
 *   grunt less     - Compila arquivos LESS para CSS
 *   grunt uglify   - Comprime arquivos JavaScript
 *   grunt watch    - Observa alterações nos arquivos
 *   grunt          - Executa todas as tarefas (default)
 */

module.exports = function(grunt) {

  // Configuração do projeto
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    // -------------------------------------------------------
    // Tarefa: Compilação de LESS para CSS
    // -------------------------------------------------------
    less: {
      development: {
        options: {
          compress: false,
          yuicompress: false,
          optimization: 2
        },
        files: {
          'dist/css/main.css': 'src/less/main.less'
        }
      },
      production: {
        options: {
          compress: true,
          yuicompress: true,
          optimization: 2
        },
        files: {
          'dist/css/main.min.css': 'src/less/main.less'
        }
      }
    },

    // -------------------------------------------------------
    // Tarefa: Compressão (minificação) de JavaScript
    // -------------------------------------------------------
    uglify: {
      options: {
        banner: '/*! <%= pkg.name %> v<%= pkg.version %> - ' +
                '<%= grunt.template.today("yyyy-mm-dd") %> */\n',
        mangle: true,
        compress: {
          drop_console: false
        }
      },
      build: {
        files: {
          'dist/js/main.min.js': ['src/js/main.js']
        }
      }
    },

    // -------------------------------------------------------
    // Tarefa: Observar alterações (Watch)
    // -------------------------------------------------------
    watch: {
      less: {
        files: ['src/less/**/*.less'],
        tasks: ['less:development'],
        options: {
          spawn: false
        }
      },
      js: {
        files: ['src/js/**/*.js'],
        tasks: ['uglify'],
        options: {
          spawn: false
        }
      }
    }

  });

  // Carregar plugins do Grunt
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-watch');

  // Registrar tarefas personalizadas
  grunt.registerTask('build:css',  ['less']);
  grunt.registerTask('build:js',   ['uglify']);
  grunt.registerTask('build',      ['less', 'uglify']);

  // Tarefa padrão (executada ao rodar apenas "grunt")
  grunt.registerTask('default',    ['less', 'uglify']);

};
